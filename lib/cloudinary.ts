import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import {
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024; // 8MB

export interface CloudinaryUploadResult {
  secure_url: string;
  public_id: string;
  bytes: number;
  format: string;
  provider: "cloudflare-r2" | "dummy-cloudinary" | "cloudinary";
  cloud_name: string;
  created_at: string;
}

export type MediaStorageMode = "r2" | "live" | "dummy";

export function getCloudinaryStatus(): {
  cloudName: string;
  uploadPreset: string;
  mode: MediaStorageMode;
  publicUrl?: string;
} {
  const r2Endpoint = process.env.R2_S3_ENDPOINT;
  const r2Bucket = process.env.R2_BUCKET_NAME;
  const r2Key = process.env.R2_ACCESS_KEY_ID;
  const r2Secret = process.env.R2_SECRET_ACCESS_KEY;
  const r2PublicUrl = process.env.R2_PUBLIC_URL;

  if (r2Endpoint && r2Bucket && r2Key && r2Secret && r2PublicUrl) {
    return {
      cloudName: r2Bucket,
      uploadPreset: "cloudflare-r2",
      mode: "r2",
      publicUrl: r2PublicUrl.replace(/\/+$/, ""),
    };
  }

  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME || "demo-adhinath-homestay";
  const apiKey = process.env.CLOUDINARY_API_KEY || "000000000000000";
  const apiSecret =
    process.env.CLOUDINARY_API_SECRET ||
    "dummy_cloudinary_secret_replace_later";

  const isDummy =
    cloudName.startsWith("demo-") ||
    apiKey === "000000000000000" ||
    apiSecret.startsWith("dummy_");

  return {
    cloudName,
    uploadPreset:
      process.env.CLOUDINARY_UPLOAD_PRESET || "homestay_unsigned_preset",
    mode: isDummy ? "dummy" : "live",
  };
}

let cachedR2Client: S3Client | null = null;

export function getR2Client(): S3Client {
  if (!cachedR2Client) {
    cachedR2Client = new S3Client({
      region: "auto",
      endpoint: process.env.R2_S3_ENDPOINT,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
      },
    });
  }
  return cachedR2Client;
}

export async function uploadBufferToR2(
  buffer: Buffer,
  objectKey: string,
  contentType: string
): Promise<string> {
  const status = getCloudinaryStatus();
  if (status.mode !== "r2" || !status.publicUrl) {
    throw new Error("Cloudflare R2 credentials are not configured.");
  }

  const client = getR2Client();
  await client.send(
    new PutObjectCommand({
      Bucket: status.cloudName,
      Key: objectKey,
      Body: buffer,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  return `${status.publicUrl}/${objectKey}`;
}

export async function uploadImageToCloudinary(
  file: File,
  folder = "homestay"
): Promise<CloudinaryUploadResult> {
  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    throw new Error(
      "Unsupported file format. Please upload JPG, PNG, WebP, or AVIF images."
    );
  }
  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image file size must be between 1 byte and 8 MB.");
  }

  const status = getCloudinaryStatus();
  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "-").toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const baseName =
    path
      .basename(file.name || "image", path.extname(file.name || ""))
      .replace(/[^a-z0-9-_]/gi, "-")
      .toLowerCase()
      .slice(0, 32) || "img";
  const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;

  // 1. Primary: Cloudflare R2 Object Storage
  if (status.mode === "r2") {
    const objectKey = `media/${safeFolder}/${baseName}-${uniqueSuffix}.${ext}`;
    const secureUrl = await uploadBufferToR2(buffer, objectKey, file.type);

    return {
      secure_url: secureUrl,
      public_id: objectKey,
      bytes: file.size,
      format: ext,
      provider: "cloudflare-r2",
      cloud_name: status.cloudName,
      created_at: new Date().toISOString(),
    };
  }

  // 2. Fallback: Live Cloudinary REST API (if configured)
  if (status.mode === "live") {
    const timestamp = Math.floor(Date.now() / 1000);
    const apiSecret = process.env.CLOUDINARY_API_SECRET!;
    const apiKey = process.env.CLOUDINARY_API_KEY!;
    const paramsToSign = `folder=${safeFolder}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto
      .createHash("sha1")
      .update(paramsToSign)
      .digest("hex");

    const formData = new FormData();
    formData.append(
      "file",
      new Blob([buffer], { type: file.type }),
      file.name || `upload.${ext}`
    );
    formData.append("folder", safeFolder);
    formData.append("timestamp", String(timestamp));
    formData.append("api_key", apiKey);
    formData.append("signature", signature);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${status.cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Cloudinary upload failed: ${errorText}`);
    }

    const payload = (await response.json()) as {
      secure_url: string;
      public_id: string;
      bytes: number;
      format: string;
      created_at: string;
    };

    return {
      secure_url: payload.secure_url,
      public_id: payload.public_id,
      bytes: payload.bytes,
      format: payload.format,
      provider: "cloudinary",
      cloud_name: status.cloudName,
      created_at: payload.created_at,
    };
  }

  // 3. Local dummy fallback
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const filename = `${safeFolder}-${baseName}-${uniqueSuffix}.${ext}`;
  const destPath = path.join(uploadsDir, filename);

  await fs.writeFile(destPath, buffer);

  return {
    secure_url: `/uploads/${filename}`,
    public_id: `${status.cloudName}/${safeFolder}/${filename}`,
    bytes: file.size,
    format: ext,
    provider: "dummy-cloudinary",
    cloud_name: status.cloudName,
    created_at: new Date().toISOString(),
  };
}

export async function listMediaLibrary(): Promise<
  Array<{ label: string; url: string; source: "seed" | "upload" }>
> {
  const results: Array<{
    label: string;
    url: string;
    source: "seed" | "upload";
  }> = [];
  const seenUrls = new Set<string>();

  const status = getCloudinaryStatus();
  if (status.mode === "r2" && status.publicUrl) {
    try {
      const client = getR2Client();
      const listed = await client.send(
        new ListObjectsV2Command({
          Bucket: status.cloudName,
          MaxKeys: 200,
        })
      );
      const contents = (listed.Contents || []).sort(
        (a, b) =>
          (b.LastModified?.getTime() || 0) - (a.LastModified?.getTime() || 0)
      );
      for (const obj of contents) {
        if (!obj.Key || obj.Key.endsWith("/")) continue;
        const url = `${status.publicUrl}/${obj.Key}`;
        seenUrls.add(url);
        results.push({
          label: path.basename(obj.Key),
          url,
          source: obj.Key.startsWith("images/") ? "seed" : "upload",
        });
      }
    } catch (error) {
      console.warn("[R2 listMediaLibrary] failed:", error);
    }
  }

  try {
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    const uploadFiles = await fs.readdir(uploadsDir);
    for (const file of uploadFiles.sort().reverse()) {
      if (file.startsWith(".")) continue;
      const url = `/uploads/${file}`;
      if (!seenUrls.has(url)) {
        results.push({ label: file, url, source: "upload" });
      }
    }
  } catch {
    // Ignore missing uploads directory
  }

  try {
    const imagesDir = path.join(process.cwd(), "public", "images");
    const seedFiles = await fs.readdir(imagesDir);
    for (const file of seedFiles.sort()) {
      if (file.startsWith(".")) continue;
      const r2Url =
        status.mode === "r2" && status.publicUrl
          ? `${status.publicUrl}/images/${file}`
          : `/images/${file}`;
      if (!seenUrls.has(r2Url)) {
        results.push({
          label: file,
          url: r2Url,
          source: "seed",
        });
      }
    }
  } catch {
    // Ignore missing images directory
  }

  return results;
}
