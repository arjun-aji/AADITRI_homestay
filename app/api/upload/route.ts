import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getCloudinaryStatus,
  listMediaLibrary,
  uploadImageToCloudinary,
} from "@/lib/cloudinary";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [media, cloudinary] = await Promise.all([
    listMediaLibrary(),
    Promise.resolve(getCloudinaryStatus()),
  ]);
  return NextResponse.json({ media, cloudinary });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "homestay");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    const result = await uploadImageToCloudinary(file, folder);
    return NextResponse.json({ ok: true, ...result }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to upload image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
