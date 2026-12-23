"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Cloud,
  Compass,
  Database,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import type {
  EnquiryDoc,
  EnquiryStatus,
  PackageDoc,
  PackageItemDoc,
  RoomDoc,
  SiteSettingsDoc,
} from "@/lib/cms";
import {
  DEFAULT_PACKAGE_FEATURES,
  DEFAULT_PACKAGE_WHY_CHOOSE,
  PackageIconKey,
  resolvePackageMediaAndDetails,
  RoomAmenity,
} from "@/lib/data";
import { AdhinathLogo } from "@/components/AdhinathLogo";
import { BackButton } from "@/components/BackButton";
import {
  CloudinaryImageField,
  MediaLibraryItem,
} from "./CloudinaryImageField";

type TabId = "overview" | "enquiries" | "rooms" | "packages" | "settings";

interface AdminDashboardClientProps {
  username: string;
  initialSettings: SiteSettingsDoc;
  initialRooms: RoomDoc[];
  initialPackages: PackageDoc[];
  initialPackageItems: PackageItemDoc[];
  initialEnquiries: EnquiryDoc[];
  initialMedia: MediaLibraryItem[];
  dbConnected: boolean;
  cloudinaryStatus: {
    cloudName: string;
    uploadPreset: string;
    mode: "r2" | "dummy" | "live";
    publicUrl?: string;
  };
}

const DEFAULT_ROOM_AMENITIES: RoomAmenity[] = [
  { label: "UP TO 2 GUESTS", icon: "guests" },
  { label: "GARDEN VIEW", icon: "view" },
  { label: "KING BED", icon: "bed" },
  { label: "AIR CONDITIONING", icon: "ac" },
  { label: "2 ADULTS", icon: "occupancy" },
  { label: "BREAKFAST ON REQUEST", icon: "breakfast" },
];

const PACKAGE_ICON_OPTIONS: Array<{ value: PackageIconKey; label: string }> = [
  { value: "waves", label: "Waves / Cliff" },
  { value: "palmtree", label: "Palm / Beach" },
  { value: "utensils", label: "Cafés & Dining" },
  { value: "sparkles", label: "Relax & Unwind" },
  { value: "camera", label: "Sightseeing" },
  { value: "compass", label: "Exploration" },
  { value: "sun", label: "Sunset / Sunrise" },
  { value: "coffee", label: "Coffee & Culture" },
  { value: "leaf", label: "Nature / Getaway" },
  { value: "car", label: "Private Transport" },
];

export function AdminDashboardClient({
  username,
  initialSettings,
  initialRooms,
  initialPackages,
  initialPackageItems,
  initialEnquiries,
  initialMedia,
  dbConnected,
  cloudinaryStatus,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [settings, setSettings] = useState<SiteSettingsDoc>(initialSettings);
  const [rooms, setRooms] = useState<RoomDoc[]>(initialRooms);
  const [packages, setPackages] = useState<PackageDoc[]>(initialPackages);
  const [packageItems, setPackageItems] =
    useState<PackageItemDoc[]>(initialPackageItems);
  const [enquiries, setEnquiries] = useState<EnquiryDoc[]>(initialEnquiries);
  const [mediaLibrary, setMediaLibrary] =
    useState<MediaLibraryItem[]>(initialMedia);

  const [enquiryFilter, setEnquiryFilter] = useState<EnquiryStatus | "all">(
    "all"
  );
  const [editingRoom, setEditingRoom] = useState<RoomDoc | null>(null);
  const [editingPackage, setEditingPackage] = useState<PackageDoc | null>(null);
  const [editingPackageItem, setEditingPackageItem] =
    useState<PackageItemDoc | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const notify = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  };

  const addMediaItem = (item: MediaLibraryItem) => {
    setMediaLibrary((prev) =>
      prev.some((m) => m.url === item.url) ? prev : [item, ...prev]
    );
  };

  const filteredEnquiries = useMemo(() => {
    if (enquiryFilter === "all") return enquiries;
    return enquiries.filter((e) => e.status === enquiryFilter);
  }, [enquiries, enquiryFilter]);

  const newEnquiriesCount = useMemo(
    () => enquiries.filter((e) => e.status === "new").length,
    [enquiries]
  );

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleUpdateEnquiryStatus = async (
    id: string,
    status: EnquiryStatus
  ) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Could not update status");
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      notify("success", `Enquiry marked as ${status}.`);
    } catch {
      notify("error", "Failed to update enquiry status.");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm("Delete this booking enquiry?")) return;
    try {
      const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      notify("success", "Enquiry deleted.");
    } catch {
      notify("error", "Failed to delete enquiry.");
    }
  };

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingRoom),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        room?: RoomDoc;
        error?: string;
      };
      if (!res.ok || !data.room) {
        throw new Error(data.error || "Failed to save room");
      }
      const savedRoom = data.room;
      setRooms((prev) => {
        const exists = prev.some((r) => r.id === savedRoom.id);
        const updated = exists
          ? prev.map((r) => (r.id === savedRoom.id ? savedRoom : r))
          : [...prev, savedRoom];
        return updated.sort((a, b) => a.order - b.order);
      });
      setEditingRoom(null);
      notify("success", `Saved "${savedRoom.name}".`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Failed to save room.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRoom = async (id: string) => {
    if (!window.confirm("Delete this room from MongoDB?")) return;
    try {
      const res = await fetch(`/api/admin/rooms/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      setRooms((prev) => prev.filter((r) => r.id !== id));
      if (editingRoom?.id === id) setEditingRoom(null);
      notify("success", "Room deleted.");
    } catch {
      notify("error", "Failed to delete room.");
    }
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackage) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPackage),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        pkg?: PackageDoc;
        error?: string;
      };
      if (!res.ok || !data.pkg) {
        throw new Error(data.error || "Failed to save package");
      }
      const savedPkg = data.pkg;
      setPackages((prev) => {
        const exists = prev.some((p) => p.id === savedPkg.id);
        const updated = exists
          ? prev.map((p) => (p.id === savedPkg.id ? savedPkg : p))
          : [...prev, savedPkg];
        return updated.sort((a, b) => a.order - b.order);
      });
      setEditingPackage(null);
      notify("success", `Saved "${savedPkg.title}".`);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Failed to save package."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePackage = async (id: string) => {
    if (!window.confirm("Delete this package sub-group from MongoDB?")) return;
    try {
      const res = await fetch(`/api/admin/packages/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setPackages((prev) => prev.filter((p) => p.id !== id));
      if (editingPackage?.id === id) setEditingPackage(null);
      notify("success", "Sub-group deleted.");
    } catch {
      notify("error", "Failed to delete sub-group.");
    }
  };

  const handleSavePackageItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPackageItem) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/package-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPackageItem),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        item?: PackageItemDoc;
        error?: string;
      };
      if (!res.ok || !data.item) {
        throw new Error(data.error || "Failed to save individual package");
      }
      const savedItem = data.item;
      setPackageItems((prev) => {
        const exists = prev.some((p) => p.id === savedItem.id);
        const updated = exists
          ? prev.map((p) => (p.id === savedItem.id ? savedItem : p))
          : [...prev, savedItem];
        return updated.sort((a, b) => a.order - b.order);
      });
      setEditingPackageItem(null);
      notify("success", `Saved "${savedItem.title}".`);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Failed to save package."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleMovePackage = async (id: string, direction: "up" | "down") => {
    const idx = packages.findIndex((p) => p.id === id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx < 0 || swapIdx < 0 || swapIdx >= packages.length) return;

    const reordered = [...packages];
    [reordered[idx], reordered[swapIdx]] = [reordered[swapIdx], reordered[idx]];
    const normalized = reordered.map((p, i) => ({ ...p, order: i + 1 }));
    setPackages(normalized);

    try {
      await Promise.all([
        fetch("/api/admin/packages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(normalized[idx]),
        }),
        fetch("/api/admin/packages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(normalized[swapIdx]),
        }),
      ]);
      notify("success", "Subgroup order updated.");
    } catch {
      notify("error", "Failed to save subgroup order.");
    }
  };

  const handleMovePackageItem = async (
    item: PackageItemDoc,
    direction: "up" | "down"
  ) => {
    const siblings = packageItems
      .filter((i) => i.categoryId === item.categoryId)
      .sort((a, b) => a.order - b.order);
    const idx = siblings.findIndex((i) => i.id === item.id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx < 0 || swapIdx < 0 || swapIdx >= siblings.length) return;

    const reordered = [...siblings];
    [reordered[idx], reordered[swapIdx]] = [reordered[swapIdx], reordered[idx]];
    const normalized = reordered.map((it, i) => ({ ...it, order: i + 1 }));
    const updatedMap = new Map(normalized.map((it) => [it.id, it]));

    setPackageItems((prev) =>
      prev
        .map((it) => updatedMap.get(it.id) ?? it)
        .sort((a, b) => a.order - b.order)
    );

    try {
      await Promise.all([
        fetch("/api/admin/package-items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(normalized[idx]),
        }),
        fetch("/api/admin/package-items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(normalized[swapIdx]),
        }),
      ]);
      notify("success", "Package order updated.");
    } catch {
      notify("error", "Failed to save package order.");
    }
  };

  const handleDeletePackageItem = async (id: string) => {
    if (!window.confirm("Delete this individual package from MongoDB?")) return;
    try {
      const res = await fetch(`/api/admin/package-items/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setPackageItems((prev) => prev.filter((p) => p.id !== id));
      if (editingPackageItem?.id === id) setEditingPackageItem(null);
      notify("success", "Individual package deleted.");
    } catch {
      notify("error", "Failed to delete individual package.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        settings?: SiteSettingsDoc;
        error?: string;
      };
      if (!res.ok || !data.settings) {
        throw new Error(data.error || "Failed to save settings");
      }
      setSettings(data.settings);
      notify("success", "Site settings & media saved to MongoDB.");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReseed = async () => {
    if (
      !window.confirm(
        "Reset rooms, packages, and site settings in MongoDB to default seed data? Enquiries will be kept."
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reseed" }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        settings?: SiteSettingsDoc;
        rooms?: RoomDoc[];
        packages?: PackageDoc[];
        packageItems?: PackageItemDoc[];
      };
      if (!res.ok || !data.ok) throw new Error("Reseed failed");
      if (data.settings) setSettings(data.settings);
      if (data.rooms) setRooms(data.rooms);
      if (data.packages) setPackages(data.packages);
      if (data.packageItems) setPackageItems(data.packageItems);
      notify("success", "Restored default rooms, packages, and settings.");
    } catch {
      notify("error", "Failed to reset seed data.");
    } finally {
      setSaving(false);
    }
  };

  const navTabs: Array<{
    id: TabId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "enquiries",
      label: "Enquiries",
      icon: <MessageSquare className="w-4 h-4" />,
      badge: newEnquiriesCount || undefined,
    },
    {
      id: "rooms",
      label: "Rooms",
      icon: <BedDouble className="w-4 h-4" />,
    },
    {
      id: "packages",
      label: "Packages",
      icon: <Compass className="w-4 h-4" />,
    },
    {
      id: "settings",
      label: "Settings & Media",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-brand-cream text-brand-text">
      {/* Top Bar */}
      <header className="bg-brand-dark text-white border-b border-white/10 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <BackButton fallbackHref="/" label="Back" variant="hero" />
            <Link href="/">
              <AdhinathLogo />
            </Link>
            <span className="hidden sm:inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-[#e6c7a8]">
              Admin CMS
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="hidden md:inline text-xs text-[#d8c3ae]">
              Signed in as <strong className="text-white">{username}</strong>
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition"
            >
              <span>View Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover px-3.5 py-1.5 text-xs font-medium text-white transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Toast feedback */}
        {toast && (
          <div
            className={`mb-5 rounded-2xl border px-4 py-3 text-sm flex items-center gap-2 shadow-sm ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-red-50 border-red-200 text-red-900"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}

        {/* Navigation tabs */}
        <div className="flex flex-wrap gap-2 mb-7 border-b border-brand-border pb-4">
          {navTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-brand-brown text-white shadow-sm"
                  : "bg-white border border-brand-border text-brand-text hover:bg-brand-beige/70"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge ? (
                <span className="rounded-full bg-brand-bronze text-white text-[10px] font-semibold px-2 py-0.5">
                  {tab.badge}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-[20px] border border-brand-border bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Rooms Listed
                </p>
                <p className="font-serif text-4xl font-semibold text-brand-text mt-2">
                  {rooms.length}
                </p>
                <p className="text-xs text-brand-muted mt-1">
                  {rooms.filter((r) => r.isActive).length} active on homepage
                </p>
              </div>

              <div className="rounded-[20px] border border-brand-border bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Tour Packages
                </p>
                <p className="font-serif text-4xl font-semibold text-brand-text mt-2">
                  {packageItems.length}
                </p>
                <p className="text-xs text-brand-muted mt-1">
                  Across {packages.length} sub-groups
                </p>
              </div>

              <div className="rounded-[20px] border border-brand-border bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Booking Enquiries
                </p>
                <p className="font-serif text-4xl font-semibold text-brand-text mt-2">
                  {enquiries.length}
                </p>
                <p className="text-xs text-brand-bronze font-medium mt-1">
                  {newEnquiriesCount} awaiting follow-up
                </p>
              </div>

              <div className="rounded-[20px] border border-brand-border bg-white p-5 shadow-soft space-y-2.5">
                <div className="flex items-center gap-2">
                  <Database
                    className={`w-4 h-4 ${
                      dbConnected ? "text-emerald-700" : "text-amber-700"
                    }`}
                  />
                  <span className="text-xs font-semibold text-brand-text">
                    MongoDB Atlas:{" "}
                    <span
                      className={
                        dbConnected ? "text-emerald-700" : "text-amber-700"
                      }
                    >
                      {dbConnected ? "Connected" : "Fallback Mode"}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Cloud className="w-4 h-4 text-brand-bronze" />
                  <span className="text-xs font-semibold text-brand-text">
                    Media:{" "}
                    {cloudinaryStatus.mode === "r2"
                      ? `Cloudflare R2 (${cloudinaryStatus.cloudName})`
                      : cloudinaryStatus.mode === "dummy"
                        ? `Dummy Cloudinary (${cloudinaryStatus.cloudName})`
                        : `Cloudinary (${cloudinaryStatus.cloudName})`}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-brand-border bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-2xl font-medium text-brand-text">
                  Recent Booking Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("enquiries")}
                  className="text-xs font-semibold text-brand-bronze hover:underline cursor-pointer"
                >
                  View All →
                </button>
              </div>

              {enquiries.length === 0 ? (
                <p className="text-sm text-brand-muted py-4">
                  No booking enquiries yet. Submissions from the website&apos;s
                  &ldquo;Book Your Stay&rdquo; modal will appear here.
                </p>
              ) : (
                <div className="divide-y divide-brand-border">
                  {enquiries.slice(0, 5).map((enq) => (
                    <div
                      key={enq.id}
                      className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-brand-text">
                          {enq.name}{" "}
                          <span className="font-normal text-brand-muted">
                            ({enq.phone})
                          </span>
                        </p>
                        <p className="text-xs text-brand-muted">
                          {enq.room} • {enq.checkIn} → {enq.checkOut} •{" "}
                          {enq.guests} guests
                        </p>
                      </div>
                      <span className="rounded-full bg-brand-beige px-3 py-1 text-[11px] font-semibold uppercase text-brand-brown">
                        {enq.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-3xl font-medium">
                Booking Enquiries
              </h2>
              <div className="flex flex-wrap gap-2">
                {(
                  ["all", "new", "contacted", "confirmed", "archived"] as const
                ).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition cursor-pointer ${
                      enquiryFilter === st
                        ? "bg-brand-brown text-white"
                        : "bg-white border border-brand-border text-brand-text hover:bg-brand-beige"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="rounded-[20px] border border-brand-border bg-white p-8 text-center text-sm text-brand-muted">
                No enquiries match this filter.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEnquiries.map((enq) => {
                  const cleanDigits = enq.phone.replace(/\D/g, "");
                  const waHref = `https://wa.me/${
                    cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits
                  }?text=${encodeURIComponent(
                    `Hello ${enq.name}, thank you for contacting Aaditri Villa Inn – Varkala regarding your enquiry for ${enq.room} (${enq.checkIn} to ${enq.checkOut}).`
                  )}`;

                  return (
                    <div
                      key={enq.id}
                      className="rounded-[20px] border border-brand-border bg-white p-5 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-serif text-xl font-medium text-brand-text">
                            {enq.name}
                          </h3>
                          <span className="text-xs text-brand-muted">
                            {enq.phone}
                          </span>
                          <span className="rounded-full bg-brand-beige px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-brown">
                            {enq.room}
                          </span>
                        </div>
                        <p className="text-xs text-brand-muted">
                          Check-in: <strong>{enq.checkIn}</strong> • Check-out:{" "}
                          <strong>{enq.checkOut}</strong> • Guests:{" "}
                          <strong>{enq.guests}</strong>
                        </p>
                        {enq.message && (
                          <p className="text-xs text-brand-text bg-brand-cream/70 rounded-xl px-3 py-2 border border-brand-border/60 mt-2">
                            {enq.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <select
                          aria-label={`Status for ${enq.name}`}
                          value={enq.status}
                          onChange={(e) =>
                            handleUpdateEnquiryStatus(
                              enq.id,
                              e.target.value as EnquiryStatus
                            )
                          }
                          className="rounded-full border border-brand-border bg-brand-cream px-3 py-1.5 text-xs font-medium text-brand-text focus:border-brand-bronze focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="archived">Archived</option>
                        </select>

                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#1f7a4c] hover:bg-[#17613b] text-white text-xs font-medium px-3.5 py-1.5 transition"
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>

                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          aria-label={`Delete enquiry from ${enq.name}`}
                          className="w-8 h-8 rounded-full border border-red-200 text-red-700 hover:bg-red-50 flex items-center justify-center transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ROOMS TAB */}
        {activeTab === "rooms" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-3xl font-medium">Rooms &amp; Stays</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingRoom({
                    id: `room-${Date.now()}`,
                    name: "",
                    pricePerNight: 3500,
                    priceFormatted: "₹3,500",
                    description: "",
                    image: { src: "/images/room-duplex.jpg", alt: "" },
                    highlights: [
                      "Air-conditioned suite with fresh cotton linens",
                      "Complimentary high-speed Wi-Fi",
                    ],
                    amenities: DEFAULT_ROOM_AMENITIES,
                    order: rooms.length + 1,
                    isActive: true,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-xs font-medium px-4 py-2 transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Room</span>
              </button>
            </div>

            {editingRoom && (
              <form
                onSubmit={handleSaveRoom}
                className="rounded-[24px] border border-brand-border bg-white p-6 shadow-card space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-medium">
                    {rooms.some((r) => r.id === editingRoom.id)
                      ? `Edit ${editingRoom.name}`
                      : "Create New Room"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingRoom(null)}
                    className="text-xs text-brand-muted hover:text-brand-text cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Room Name
                    </label>
                    <input
                      type="text"
                      required
                      value={editingRoom.name}
                      onChange={(e) =>
                        setEditingRoom({ ...editingRoom, name: e.target.value })
                      }
                      placeholder="e.g. Garden Villa"
                      className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Price per Night (INR)
                    </label>
                    <input
                      type="number"
                      min={500}
                      required
                      value={editingRoom.pricePerNight}
                      onChange={(e) =>
                        setEditingRoom({
                          ...editingRoom,
                          pricePerNight: Number(e.target.value),
                        })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Order
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={editingRoom.order}
                        onChange={(e) =>
                          setEditingRoom({
                            ...editingRoom,
                            order: Number(e.target.value),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex items-end pb-2">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingRoom.isActive}
                          onChange={(e) =>
                            setEditingRoom({
                              ...editingRoom,
                              isActive: e.target.checked,
                            })
                          }
                          className="accent-brand-bronze"
                        />
                        <span>Visible</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={editingRoom.description}
                    onChange={(e) =>
                      setEditingRoom({
                        ...editingRoom,
                        description: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                  />
                </div>

                <CloudinaryImageField
                  label="Room Photograph"
                  folder="rooms"
                  src={editingRoom.image.src}
                  alt={editingRoom.image.alt}
                  mediaLibrary={mediaLibrary}
                  onMediaUploaded={addMediaItem}
                  onChange={(image) =>
                    setEditingRoom({ ...editingRoom, image })
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Modal Highlights (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={editingRoom.highlights.join("\n")}
                      onChange={(e) =>
                        setEditingRoom({
                          ...editingRoom,
                          highlights: e.target.value.split("\n"),
                        })
                      }
                      className="w-full rounded-xl border border-brand-border px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Card Amenities (6 uppercase labels)
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {editingRoom.amenities.map((am, i) => (
                        <input
                          key={`${am.icon}-${i}`}
                          type="text"
                          value={am.label}
                          onChange={(e) => {
                            const next = [...editingRoom.amenities];
                            next[i] = { ...am, label: e.target.value };
                            setEditingRoom({ ...editingRoom, amenities: next });
                          }}
                          className="rounded-lg border border-brand-border px-2.5 py-1.5 text-xs"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs font-medium px-6 py-2.5 transition cursor-pointer"
                  >
                    {saving ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    <span>Save Room to MongoDB</span>
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="rounded-[20px] border border-brand-border bg-white overflow-hidden shadow-soft flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-brand-beige">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.image.src}
                      alt={room.image.alt}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-3 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                        room.isActive
                          ? "bg-emerald-900/85 text-white"
                          : "bg-stone-700/85 text-white"
                      }`}
                    >
                      {room.isActive ? "Active" : "Hidden"}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-brand-bronze">
                        {room.priceFormatted} / Night
                      </p>
                      <h3 className="font-serif text-2xl font-medium text-brand-text">
                        {room.name}
                      </h3>
                      <p className="mt-1 text-xs text-brand-muted line-clamp-2">
                        {room.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setEditingRoom(room)}
                        className="rounded-full border border-brand-brown/30 hover:bg-brand-beige px-3.5 py-1 text-xs font-medium transition cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRoom(room.id)}
                        aria-label={`Delete ${room.name}`}
                        className="p-1.5 rounded-full text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PACKAGES TAB */}
        {activeTab === "packages" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl font-medium text-brand-text">
                  Tour Package Categories (Subgroups)
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  Configure categories and manage individual packages with
                  dedicated pages inside each subgroup.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingPackage({
                    id: `group-${Date.now()}`,
                    title: "",
                    subtitle: "",
                    duration: "1 Day",
                    description: "",
                    image: { src: "/images/pkg-varkala.jpg", alt: "" },
                    order: packages.length + 1,
                    isActive: true,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-dark hover:bg-brand-brown text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 shadow-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Subgroup</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {packages.map((pkg, pkgIdx) => {
                const innerItems = packageItems
                  .filter((item) => item.categoryId === pkg.id)
                  .sort((a, b) => a.order - b.order);

                const openNewInnerPackage = () =>
                  setEditingPackageItem({
                    id: `item-${Date.now()}`,
                    slug: "",
                    categoryId: pkg.id,
                    title: "",
                    subtitle: "",
                    duration: pkg.duration || "1 Day",
                    price: 3500,
                    priceFormatted: "₹3,500",
                    priceUnit: "Per Person",
                    location: "Varkala, Kerala",
                    shortDescription: "",
                    aboutHeading: `Experience ${pkg.title}`,
                    overview: "",
                    image: {
                      src: pkg.image.src || "/images/pkg-varkala.jpg",
                      alt: "",
                    },
                    gallery: [
                      pkg.image,
                      { src: "/images/about-1.jpg", alt: "Homestay veranda" },
                      { src: "/images/hero-1.jpg", alt: "Homestay suite" },
                      { src: "/images/banner-pool.jpg", alt: "Evening courtyard" },
                    ],
                    features: DEFAULT_PACKAGE_FEATURES,
                    whyChoose: DEFAULT_PACKAGE_WHY_CHOOSE,
                    highlights: [
                      "Private local transfers from Aaditri Villa Inn",
                      "Curated sightseeing & host coordination",
                    ],
                    inclusions: [
                      "Private AC transport",
                      "Experienced local coordinator",
                    ],
                    exclusions: ["Personal meals & entry tickets"],
                    itinerary: [
                      {
                        timeOrDay: "Morning",
                        title: "Departure from Homestay",
                        description:
                          "Pick up from Aaditri Villa Inn after breakfast.",
                      },
                    ],
                    order: innerItems.length + 1,
                    isActive: true,
                  });

                return (
                  <div
                    key={pkg.id}
                    className="rounded-2xl border border-brand-border bg-white p-4 shadow-soft flex flex-col justify-between"
                  >
                    <div>
                      {/* Cover image */}
                      <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-brand-beige">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={pkg.image.src}
                          alt={pkg.image.alt}
                          className="w-full h-full object-cover"
                        />
                        <Link
                          href={`/packages/${pkg.id}`}
                          target="_blank"
                          title={`Open ${pkg.title} page`}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-brand-dark/80 hover:bg-brand-bronze text-white flex items-center justify-center transition"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      {/* Subgroup heading & category code */}
                      <div className="mt-3.5">
                        <h3 className="font-serif text-[22px] font-medium text-brand-text leading-snug">
                          {pkg.title}
                        </h3>
                        <p className="text-[10.5px] font-semibold tracking-wider uppercase text-brand-bronze mt-0.5 truncate">
                          CATEGORY: {pkg.id.toUpperCase()}
                        </p>
                        <p className="text-xs text-brand-muted mt-1.5 line-clamp-2 leading-relaxed">
                          {pkg.description || pkg.subtitle}
                        </p>
                      </div>

                      {/* PACKAGES INSIDE (N) */}
                      <div className="mt-4 pt-3 border-t border-brand-border/80">
                        <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-brand-muted mb-2">
                          PACKAGES INSIDE ({innerItems.length})
                        </p>

                        {innerItems.length === 0 ? (
                          <div className="rounded-lg border border-dashed border-brand-border bg-brand-cream/40 px-3 py-4 text-center text-[11px] text-brand-muted">
                            No packages yet. Click Add Package below.
                          </div>
                        ) : (
                          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
                            {innerItems.map((item, itemIdx) => (
                              <div
                                key={item.id}
                                className="flex items-center justify-between gap-1.5 rounded-lg border border-brand-border bg-brand-cream/40 px-2.5 py-1.5 hover:border-brand-bronze/60 transition"
                              >
                                <Link
                                  href={`/packages/${item.categoryId}/${item.slug}`}
                                  target="_blank"
                                  title={`${item.title} (${item.priceFormatted}) — Open dedicated page`}
                                  className="text-xs font-medium text-brand-text hover:text-brand-bronze truncate flex-1"
                                >
                                  {item.title}
                                </Link>

                                <div className="flex items-center gap-0.5 shrink-0 text-brand-muted">
                                  <button
                                    type="button"
                                    disabled={itemIdx === 0}
                                    onClick={() =>
                                      handleMovePackageItem(item, "up")
                                    }
                                    aria-label={`Move ${item.title} up`}
                                    className="p-1 rounded hover:bg-white hover:text-brand-text disabled:opacity-30 cursor-pointer disabled:cursor-default"
                                  >
                                    <ArrowUp className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    disabled={itemIdx === innerItems.length - 1}
                                    onClick={() =>
                                      handleMovePackageItem(item, "down")
                                    }
                                    aria-label={`Move ${item.title} down`}
                                    className="p-1 rounded hover:bg-white hover:text-brand-text disabled:opacity-30 cursor-pointer disabled:cursor-default"
                                  >
                                    <ArrowDown className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const resolved =
                                        resolvePackageMediaAndDetails(item);
                                      setEditingPackageItem({
                                        ...item,
                                        aboutHeading: resolved.aboutHeading,
                                        gallery: resolved.gallery,
                                        features: resolved.features,
                                        whyChoose: resolved.whyChoose,
                                      });
                                    }}
                                    aria-label={`Edit ${item.title}`}
                                    className="p-1 rounded hover:bg-white hover:text-brand-bronze cursor-pointer"
                                  >
                                    <Pencil className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleDeletePackageItem(item.id)
                                    }
                                    aria-label={`Delete ${item.title}`}
                                    className="p-1 rounded hover:bg-red-50 hover:text-red-700 cursor-pointer"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card footer: + ADD PACKAGE + subgroup actions */}
                    <div className="mt-4 pt-3 border-t border-brand-border flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={openNewInnerPackage}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand-dark hover:bg-brand-brown text-white text-[10.5px] font-semibold uppercase tracking-wider px-3 py-2 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Package</span>
                      </button>

                      <div className="flex items-center gap-0.5 text-brand-muted">
                        <button
                          type="button"
                          disabled={pkgIdx === 0}
                          onClick={() => handleMovePackage(pkg.id, "up")}
                          aria-label={`Move ${pkg.title} up`}
                          className="p-1.5 rounded-md border border-brand-border/70 bg-brand-cream/40 hover:bg-brand-beige hover:text-brand-text disabled:opacity-30 cursor-pointer disabled:cursor-default"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={pkgIdx === packages.length - 1}
                          onClick={() => handleMovePackage(pkg.id, "down")}
                          aria-label={`Move ${pkg.title} down`}
                          className="p-1.5 rounded-md border border-brand-border/70 bg-brand-cream/40 hover:bg-brand-beige hover:text-brand-text disabled:opacity-30 cursor-pointer disabled:cursor-default"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingPackage(pkg)}
                          aria-label={`Edit ${pkg.title}`}
                          className="p-1.5 rounded-md border border-brand-border/70 bg-brand-cream/40 hover:bg-brand-beige hover:text-brand-bronze cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePackage(pkg.id)}
                          aria-label={`Delete ${pkg.title}`}
                          className="p-1.5 rounded-md border border-brand-border/70 bg-brand-cream/40 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal: Subgroup Create / Edit */}
            {editingPackage && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
              >
                <div
                  className="fixed inset-0 bg-black/60 backdrop-blur-xs"
                  onClick={() => setEditingPackage(null)}
                />
                <form
                  onSubmit={handleSavePackage}
                  className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] border border-brand-border bg-white p-6 shadow-2xl space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                    <h3 className="font-serif text-2xl font-medium">
                      {packages.some((p) => p.id === editingPackage.id)
                        ? `Edit Subgroup: ${editingPackage.title}`
                        : "Create Package Subgroup"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingPackage(null)}
                      aria-label="Close subgroup modal"
                      className="p-1.5 rounded-full hover:bg-brand-beige text-brand-muted cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">
                        Subgroup Title
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackage.title}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            title: e.target.value,
                          })
                        }
                        placeholder="e.g. Varkala Package"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Duration Label
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackage.duration}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            duration: e.target.value,
                          })
                        }
                        placeholder="e.g. 2 Days / 1 Night"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Order
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={editingPackage.order}
                          onChange={(e) =>
                            setEditingPackage({
                              ...editingPackage,
                              order: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingPackage.isActive}
                            onChange={(e) =>
                              setEditingPackage({
                                ...editingPackage,
                                isActive: e.target.checked,
                              })
                            }
                            className="accent-brand-bronze"
                          />
                          <span>Visible</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Card Subtitle
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackage.subtitle}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            subtitle: e.target.value,
                          })
                        }
                        placeholder="e.g. Beaches • Cliffs • Cafés"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Subgroup Description
                      </label>
                      <input
                        type="text"
                        value={editingPackage.description || ""}
                        onChange={(e) =>
                          setEditingPackage({
                            ...editingPackage,
                            description: e.target.value,
                          })
                        }
                        placeholder="Short overview shown on subgroup card & page"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <CloudinaryImageField
                    label="Subgroup Cover Photo"
                    folder="packages"
                    src={editingPackage.image.src}
                    alt={editingPackage.image.alt}
                    mediaLibrary={mediaLibrary}
                    onMediaUploaded={addMediaItem}
                    onChange={(image) =>
                      setEditingPackage({ ...editingPackage, image })
                    }
                  />

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingPackage(null)}
                      className="rounded-full border border-brand-border px-5 py-2 text-xs font-medium hover:bg-brand-beige cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs font-medium px-6 py-2.5 transition cursor-pointer"
                    >
                      {saving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      <span>Save Subgroup</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Modal: Individual Package Create / Edit */}
            {editingPackageItem && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                role="dialog"
                aria-modal="true"
              >
                <div
                  className="fixed inset-0 bg-black/60 backdrop-blur-xs"
                  onClick={() => setEditingPackageItem(null)}
                />
                <form
                  onSubmit={handleSavePackageItem}
                  className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[24px] border border-brand-border bg-white p-6 shadow-2xl space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-brand-border">
                    <div className="flex items-center gap-3">
                      <h3 className="font-serif text-2xl font-medium">
                        {packageItems.some((p) => p.id === editingPackageItem.id)
                          ? `Edit Package: ${editingPackageItem.title}`
                          : "Add Individual Package"}
                      </h3>
                      {editingPackageItem.slug &&
                        packageItems.some(
                          (p) => p.id === editingPackageItem.id
                        ) && (
                          <Link
                            href={`/packages/${editingPackageItem.categoryId}/${editingPackageItem.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 rounded-full bg-brand-beige hover:bg-brand-bronze hover:text-white text-brand-text px-3 py-1 text-xs font-medium transition"
                          >
                            <span>Dedicated Page</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingPackageItem(null)}
                      aria-label="Close package modal"
                      className="p-1.5 rounded-full hover:bg-brand-beige text-brand-muted cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Subgroup
                      </label>
                      <select
                        value={editingPackageItem.categoryId}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            categoryId: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm bg-white"
                      >
                        {packages.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="lg:col-span-2">
                      <label className="block text-xs font-semibold mb-1">
                        Package Title
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackageItem.title}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            title: e.target.value,
                          })
                        }
                        placeholder="e.g. Varkala Cliff & Beach Escape"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        URL Slug (auto if blank)
                      </label>
                      <input
                        type="text"
                        value={editingPackageItem.slug}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            slug: e.target.value,
                          })
                        }
                        placeholder="varkala-cliff-beach-escape"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Price (INR, 0 = On Request)
                      </label>
                      <input
                        type="number"
                        min={0}
                        required
                        value={editingPackageItem.price}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            price: Number(e.target.value),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Price Unit
                      </label>
                      <input
                        type="text"
                        value={editingPackageItem.priceUnit}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            priceUnit: e.target.value,
                          })
                        }
                        placeholder="Per Person / Per Couple"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Duration
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackageItem.duration}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            duration: e.target.value,
                          })
                        }
                        placeholder="e.g. 2 Days / 1 Night"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={editingPackageItem.location}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            location: e.target.value,
                          })
                        }
                        placeholder="e.g. Varkala North Cliff"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Order
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={editingPackageItem.order}
                          onChange={(e) =>
                            setEditingPackageItem({
                              ...editingPackageItem,
                              order: Number(e.target.value),
                            })
                          }
                          className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingPackageItem.isActive}
                            onChange={(e) =>
                              setEditingPackageItem({
                                ...editingPackageItem,
                                isActive: e.target.checked,
                              })
                            }
                            className="accent-brand-bronze"
                          />
                          <span>Visible</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Subtitle / Tags
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackageItem.subtitle}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            subtitle: e.target.value,
                          })
                        }
                        placeholder="e.g. Papanasam Beach • North Cliff • Sunset Walk"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Short Summary (shown on subgroup card)
                      </label>
                      <input
                        type="text"
                        required
                        value={editingPackageItem.shortDescription}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            shortDescription: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        About Section Heading
                      </label>
                      <input
                        type="text"
                        value={editingPackageItem.aboutHeading || ""}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            aboutHeading: e.target.value,
                          })
                        }
                        placeholder="e.g. Experience the Best of Varkala"
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        About Overview Paragraph
                      </label>
                      <textarea
                        rows={2}
                        value={editingPackageItem.overview}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            overview: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <CloudinaryImageField
                    label="Hero Banner Cover Image"
                    folder={`packages-${editingPackageItem.categoryId}`}
                    src={editingPackageItem.image.src}
                    alt={editingPackageItem.image.alt}
                    mediaLibrary={mediaLibrary}
                    onMediaUploaded={addMediaItem}
                    onChange={(image) =>
                      setEditingPackageItem({ ...editingPackageItem, image })
                    }
                  />

                  {/* 5 Experience Feature Icons */}
                  <div className="rounded-2xl border border-brand-border bg-brand-cream/50 p-4 space-y-3">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-brown">
                      About Feature Strip (5 Icons)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                      {(
                        editingPackageItem.features &&
                        editingPackageItem.features.length > 0
                          ? editingPackageItem.features
                          : DEFAULT_PACKAGE_FEATURES
                      ).map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="bg-white rounded-xl border border-brand-border p-2.5 space-y-1.5"
                        >
                          <select
                            value={feat.icon}
                            onChange={(e) => {
                              const base =
                                editingPackageItem.features &&
                                editingPackageItem.features.length > 0
                                  ? [...editingPackageItem.features]
                                  : [...DEFAULT_PACKAGE_FEATURES];
                              base[fIdx] = {
                                ...feat,
                                icon: e.target.value as PackageIconKey,
                              };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                features: base,
                              });
                            }}
                            className="w-full rounded-lg border border-brand-border px-2 py-1 text-[11px] bg-white"
                          >
                            {PACKAGE_ICON_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={feat.label}
                            onChange={(e) => {
                              const base =
                                editingPackageItem.features &&
                                editingPackageItem.features.length > 0
                                  ? [...editingPackageItem.features]
                                  : [...DEFAULT_PACKAGE_FEATURES];
                              base[fIdx] = { ...feat, label: e.target.value };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                features: base,
                              });
                            }}
                            className="w-full rounded-lg border border-brand-border px-2 py-1 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3 Trip Highlights ("Why Choose This Package?") */}
                  <div className="rounded-2xl border border-brand-border bg-brand-cream/50 p-4 space-y-3">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-brown">
                      Trip Highlights — Why Choose This Package? (3 Columns)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {(
                        editingPackageItem.whyChoose &&
                        editingPackageItem.whyChoose.length > 0
                          ? editingPackageItem.whyChoose
                          : DEFAULT_PACKAGE_WHY_CHOOSE
                      ).map((wc, wIdx) => (
                        <div
                          key={wIdx}
                          className="bg-white rounded-xl border border-brand-border p-2.5 space-y-1.5"
                        >
                          <select
                            value={wc.icon}
                            onChange={(e) => {
                              const base =
                                editingPackageItem.whyChoose &&
                                editingPackageItem.whyChoose.length > 0
                                  ? [...editingPackageItem.whyChoose]
                                  : [...DEFAULT_PACKAGE_WHY_CHOOSE];
                              base[wIdx] = {
                                ...wc,
                                icon: e.target.value as PackageIconKey,
                              };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                whyChoose: base,
                              });
                            }}
                            className="w-full rounded-lg border border-brand-border px-2 py-1 text-[11px] bg-white"
                          >
                            {PACKAGE_ICON_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={wc.title}
                            onChange={(e) => {
                              const base =
                                editingPackageItem.whyChoose &&
                                editingPackageItem.whyChoose.length > 0
                                  ? [...editingPackageItem.whyChoose]
                                  : [...DEFAULT_PACKAGE_WHY_CHOOSE];
                              base[wIdx] = { ...wc, title: e.target.value };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                whyChoose: base,
                              });
                            }}
                            className="w-full rounded-lg border border-brand-border px-2 py-1 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Photo Slider & Gallery Images */}
                  <div className="rounded-2xl border border-brand-border bg-brand-cream/50 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-brown">
                        Package Photo Slider &amp; Gallery (
                        {(editingPackageItem.gallery || []).length})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            gallery: [
                              ...(editingPackageItem.gallery || []),
                              {
                                src: editingPackageItem.image.src || "/images/pkg-varkala.jpg",
                                alt: `${editingPackageItem.title || "Package"} gallery photo`,
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-white border border-brand-border px-3 py-1 text-xs font-medium hover:bg-brand-beige cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-brand-bronze" />
                        <span>Add Gallery Photo</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {(editingPackageItem.gallery || []).map((gImg, gIdx) => (
                        <div key={gIdx} className="relative">
                          <CloudinaryImageField
                            label={`Gallery Photo ${gIdx + 1}`}
                            folder={`packages-${editingPackageItem.categoryId}-gallery`}
                            src={gImg.src}
                            alt={gImg.alt}
                            mediaLibrary={mediaLibrary}
                            onMediaUploaded={addMediaItem}
                            onChange={(nextImg) => {
                              const next = [
                                ...(editingPackageItem.gallery || []),
                              ];
                              next[gIdx] = nextImg;
                              setEditingPackageItem({
                                ...editingPackageItem,
                                gallery: next,
                              });
                            }}
                          />
                          {(editingPackageItem.gallery || []).length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingPackageItem({
                                  ...editingPackageItem,
                                  gallery: (
                                    editingPackageItem.gallery || []
                                  ).filter((_, idx) => idx !== gIdx),
                                })
                              }
                              aria-label={`Remove gallery photo ${gIdx + 1}`}
                              className="mt-1 text-[11px] font-medium text-red-700 hover:underline cursor-pointer"
                            >
                              Remove Photo {gIdx + 1}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Highlights (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingPackageItem.highlights.join("\n")}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            highlights: e.target.value.split("\n"),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Inclusions (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingPackageItem.inclusions.join("\n")}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            inclusions: e.target.value.split("\n"),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Exclusions (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingPackageItem.exclusions.join("\n")}
                        onChange={(e) =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            exclusions: e.target.value.split("\n"),
                          })
                        }
                        className="w-full rounded-xl border border-brand-border px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  {/* Itinerary builder */}
                  <div className="rounded-2xl border border-brand-border bg-brand-cream/50 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-brown">
                        Itinerary Stops ({editingPackageItem.itinerary.length})
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPackageItem({
                            ...editingPackageItem,
                            itinerary: [
                              ...editingPackageItem.itinerary,
                              {
                                timeOrDay: `Stop ${
                                  editingPackageItem.itinerary.length + 1
                                }`,
                                title: "",
                                description: "",
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-full bg-white border border-brand-border px-3 py-1 text-xs font-medium hover:bg-brand-beige cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-brand-bronze" />
                        <span>Add Stop</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {editingPackageItem.itinerary.map((stop, sIdx) => (
                        <div
                          key={sIdx}
                          className="grid grid-cols-1 md:grid-cols-12 gap-2.5 bg-white rounded-xl border border-brand-border p-3 items-start"
                        >
                          <input
                            type="text"
                            placeholder="Day / Time"
                            value={stop.timeOrDay}
                            onChange={(e) => {
                              const next = [...editingPackageItem.itinerary];
                              next[sIdx] = { ...stop, timeOrDay: e.target.value };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                itinerary: next,
                              });
                            }}
                            className="md:col-span-3 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Stop Title"
                            value={stop.title}
                            onChange={(e) => {
                              const next = [...editingPackageItem.itinerary];
                              next[sIdx] = { ...stop, title: e.target.value };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                itinerary: next,
                              });
                            }}
                            className="md:col-span-3 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Details"
                            value={stop.description}
                            onChange={(e) => {
                              const next = [...editingPackageItem.itinerary];
                              next[sIdx] = {
                                ...stop,
                                description: e.target.value,
                              };
                              setEditingPackageItem({
                                ...editingPackageItem,
                                itinerary: next,
                              });
                            }}
                            className="md:col-span-5 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setEditingPackageItem({
                                ...editingPackageItem,
                                itinerary: editingPackageItem.itinerary.filter(
                                  (_, idx) => idx !== sIdx
                                ),
                              })
                            }
                            aria-label="Remove itinerary stop"
                            className="md:col-span-1 p-1.5 rounded-lg text-red-700 hover:bg-red-50 flex justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingPackageItem(null)}
                      className="rounded-full border border-brand-border px-5 py-2 text-xs font-medium hover:bg-brand-beige cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs font-medium px-6 py-2.5 transition cursor-pointer"
                    >
                      {saving ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Save className="w-3.5 h-3.5" />
                      )}
                      <span>Save Individual Package</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* SETTINGS & MEDIA TAB */}
        {activeTab === "settings" && (
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-3xl font-medium">
                  Site Settings &amp; Photography
                </h2>
                <p className="text-xs text-brand-muted mt-0.5">
                  {cloudinaryStatus.mode === "r2" ? (
                    <>
                      Uploads are stored directly in{" "}
                      <strong>Cloudflare R2</strong> (bucket{" "}
                      <code>{cloudinaryStatus.cloudName}</code>) and served via
                      your R2 public CDN.
                    </>
                  ) : (
                    <>
                      Uploads use local storage (<code>public/uploads</code>)
                      when R2 credentials are not set.
                    </>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleReseed}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-brown/35 bg-white hover:bg-brand-beige text-brand-text text-xs font-medium px-4 py-2 transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-xs font-medium px-5 py-2 transition cursor-pointer"
                >
                  {saving ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Save className="w-3.5 h-3.5" />
                  )}
                  <span>Save Settings</span>
                </button>
              </div>
            </div>

            <div className="rounded-[24px] border border-brand-border bg-white p-6 shadow-soft grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Phone Display
                </label>
                <input
                  type="text"
                  value={settings.phoneDisplay}
                  onChange={(e) =>
                    setSettings({ ...settings, phoneDisplay: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  WhatsApp Number (digits with country code)
                </label>
                <input
                  type="text"
                  value={settings.whatsappNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsappNumber: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Location Address
                </label>
                <input
                  type="text"
                  value={settings.location}
                  onChange={(e) =>
                    setSettings({ ...settings, location: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold mb-1">
                  Main Group Travel &amp; Forex Website URL
                </label>
                <input
                  type="url"
                  value={settings.mainSiteUrl}
                  onChange={(e) =>
                    setSettings({ ...settings, mainSiteUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-brand-border px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="rounded-[24px] border border-brand-border bg-white p-6 shadow-soft space-y-4">
              <h3 className="font-serif text-2xl font-medium">
                Hero, About &amp; Banner Images
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {settings.heroSlides.map((slide, idx) => (
                  <CloudinaryImageField
                    key={`hero-${idx}`}
                    label={`Hero Slide ${idx + 1}`}
                    folder="hero"
                    src={slide.src}
                    alt={slide.alt}
                    mediaLibrary={mediaLibrary}
                    onMediaUploaded={addMediaItem}
                    onChange={(next) => {
                      const slides = [...settings.heroSlides];
                      slides[idx] = next;
                      setSettings({ ...settings, heroSlides: slides });
                    }}
                  />
                ))}

                {settings.aboutImages.map((img, idx) => (
                  <CloudinaryImageField
                    key={`about-${idx}`}
                    label={`About Photo ${idx + 1}`}
                    folder="about"
                    src={img.src}
                    alt={img.alt}
                    mediaLibrary={mediaLibrary}
                    onMediaUploaded={addMediaItem}
                    onChange={(next) => {
                      const about: [typeof next, typeof next] = [
                        ...settings.aboutImages,
                      ] as [typeof next, typeof next];
                      about[idx] = next;
                      setSettings({ ...settings, aboutImages: about });
                    }}
                  />
                ))}
              </div>

              <CloudinaryImageField
                label="Experience the Stay Pool Banner"
                folder="banners"
                src={settings.bannerPool.src}
                alt={settings.bannerPool.alt}
                mediaLibrary={mediaLibrary}
                onMediaUploaded={addMediaItem}
                onChange={(bannerPool) =>
                  setSettings({ ...settings, bannerPool })
                }
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
