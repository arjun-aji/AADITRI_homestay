"use client";

import React, { useRef, useState } from "react";
import { Check, CloudUpload, FolderOpen, Loader2, X } from "lucide-react";

export interface MediaLibraryItem {
  label: string;
  url: string;
  source: "seed" | "upload";
}

interface CloudinaryImageFieldProps {
  label: string;
  src: string;
  alt: string;
  folder?: string;
  mediaLibrary: MediaLibraryItem[];
  onMediaUploaded?: (item: MediaLibraryItem) => void;
  onChange: (next: { src: string; alt: string }) => void;
}

export function CloudinaryImageField({
  label,
  src,
  alt,
  folder = "homestay",
  mediaLibrary,
  onMediaUploaded,
  onChange,
}: CloudinaryImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMeta, setUploadMeta] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploadMeta(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        secure_url?: string;
        public_id?: string;
        provider?: string;
        error?: string;
      };

      if (!res.ok || !data.secure_url) {
        throw new Error(data.error || "Upload failed");
      }

      onChange({ src: data.secure_url, alt });
      const providerLabel =
        data.provider === "cloudflare-r2"
          ? "Cloudflare R2"
          : data.provider === "cloudinary"
            ? "Cloudinary"
            : "Local Storage";
      setUploadMeta(`${providerLabel} • ${data.public_id}`);
      onMediaUploaded?.({
        label: file.name,
        url: data.secure_url,
        source: "upload",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-cream/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-brown">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover disabled:opacity-60 text-white text-xs font-medium px-3.5 py-1.5 transition cursor-pointer"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CloudUpload className="w-3.5 h-3.5" />
            )}
            <span>{uploading ? "Uploading..." : "Upload (R2)"}</span>
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-brown/30 bg-white hover:bg-brand-beige text-brand-text text-xs font-medium px-3 py-1.5 transition cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5 text-brand-bronze" />
            <span>Library</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-4">
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-brand-border bg-brand-beige">
            {src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={alt || label}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-brand-muted">
                No preview
              </div>
            )}
          </div>
        </div>

        <div className="sm:col-span-8 space-y-2.5">
          <div>
            <label className="block text-[11px] font-medium text-brand-muted mb-1">
              Image URL / Path
            </label>
            <input
              type="text"
              value={src}
              onChange={(e) => onChange({ src: e.target.value, alt })}
              placeholder="/images/room-duplex.jpg or https://res.cloudinary.com/..."
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-bronze focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-brand-muted mb-1">
              Alt Text (SEO &amp; Accessibility)
            </label>
            <input
              type="text"
              value={alt}
              onChange={(e) => onChange({ src, alt: e.target.value })}
              placeholder="Descriptive image caption"
              className="w-full rounded-xl border border-brand-border bg-white px-3 py-2 text-xs text-brand-text focus:border-brand-bronze focus:outline-none"
            />
          </div>
        </div>
      </div>

      {uploadMeta && (
        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1">
          <Check className="w-3.5 h-3.5" />
          <span>Uploaded via {uploadMeta}</span>
        </p>
      )}
      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
          {error}
        </p>
      )}

      {pickerOpen && (
        <div className="rounded-xl border border-brand-border bg-white p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-brand-text">
              Select from Media Library ({mediaLibrary.length})
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="p-1 rounded-full hover:bg-brand-beige text-brand-muted cursor-pointer"
              aria-label="Close media library"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-44 overflow-y-auto">
            {mediaLibrary.map((item) => (
              <button
                key={item.url}
                type="button"
                onClick={() => {
                  onChange({ src: item.url, alt });
                  setPickerOpen(false);
                }}
                className={`group text-left rounded-lg overflow-hidden border transition cursor-pointer ${
                  src === item.url
                    ? "border-brand-bronze ring-2 ring-brand-bronze/40"
                    : "border-brand-border hover:border-brand-bronze"
                }`}
              >
                <div className="aspect-[16/10] bg-brand-beige overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-1.5 py-1 text-[10px] truncate text-brand-muted">
                  {item.label}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
