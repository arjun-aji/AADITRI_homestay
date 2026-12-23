import { ObjectId } from "mongodb";
import {
  IMAGES,
  PACKAGE_ITEMS,
  PACKAGES,
  PackageItem,
  ROOMS,
  Room,
  SITE_CONFIG,
  TourPackage,
} from "./data";
import { getDb } from "./mongodb";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface SiteSettingsDoc {
  _id?: string;
  brandName: string;
  shortName: string;
  parentBrand: string;
  location: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  mainSiteUrl: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  heroSlides: ImageAsset[];
  aboutImages: [ImageAsset, ImageAsset];
  bannerPool: ImageAsset;
  updatedAt: string;
}

export interface RoomDoc extends Room {
  order: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface PackageDoc extends TourPackage {
  order: number;
  isActive: boolean;
  updatedAt?: string;
}

export interface PackageItemDoc extends PackageItem {
  order: number;
  isActive: boolean;
  updatedAt?: string;
}

export type EnquiryStatus = "new" | "contacted" | "confirmed" | "archived";

export interface EnquiryDoc {
  id: string;
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  room: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface CmsData {
  settings: SiteSettingsDoc;
  rooms: RoomDoc[];
  packages: PackageDoc[];
  packageItems: PackageItemDoc[];
  dbConnected: boolean;
  source: "mongodb" | "fallback";
}

export function getDefaultSettings(): SiteSettingsDoc {
  return {
    _id: "site",
    brandName: SITE_CONFIG.brandName,
    shortName: SITE_CONFIG.shortName,
    parentBrand: SITE_CONFIG.parentBrand,
    location: SITE_CONFIG.location,
    phoneDisplay: SITE_CONFIG.phoneDisplay,
    phoneHref: SITE_CONFIG.phoneHref,
    whatsappNumber: SITE_CONFIG.whatsappNumber,
    email: SITE_CONFIG.email,
    mainSiteUrl: SITE_CONFIG.mainSiteUrl,
    social: {
      instagram: SITE_CONFIG.social.instagram,
      facebook: SITE_CONFIG.social.facebook,
      youtube: SITE_CONFIG.social.youtube,
    },
    heroSlides: [
      { src: IMAGES.hero1.src, alt: IMAGES.hero1.alt },
      { src: IMAGES.hero2.src, alt: IMAGES.hero2.alt },
    ],
    aboutImages: [
      { src: IMAGES.about1.src, alt: IMAGES.about1.alt },
      { src: IMAGES.about2.src, alt: IMAGES.about2.alt },
    ],
    bannerPool: { src: IMAGES.bannerPool.src, alt: IMAGES.bannerPool.alt },
    updatedAt: new Date().toISOString(),
  };
}

export function getDefaultRooms(): RoomDoc[] {
  return ROOMS.map((r, index) => ({
    ...r,
    order: index + 1,
    isActive: true,
  }));
}

export function getDefaultPackages(): PackageDoc[] {
  return PACKAGES.map((p, index) => ({
    ...p,
    order: index + 1,
    isActive: true,
  }));
}

export function getDefaultPackageItems(): PackageItemDoc[] {
  return PACKAGE_ITEMS.map((item, index) => ({
    ...item,
    order: index + 1,
    isActive: true,
  }));
}

export function formatInrPrice(amount: number): string {
  if (!amount || amount <= 0) return "On Request";
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

async function runSeed() {
  const db = await getDb();
  const settingsCol = db.collection<SiteSettingsDoc>("settings");
  const roomsCol = db.collection<RoomDoc>("rooms");
  const packagesCol = db.collection<PackageDoc>("packages");
  const packageItemsCol = db.collection<PackageItemDoc>("package_items");

  const existingSettings = await settingsCol.findOne({ _id: "site" });
  if (!existingSettings) {
    await settingsCol.updateOne(
      { _id: "site" },
      { $setOnInsert: getDefaultSettings() },
      { upsert: true }
    );
  }

  if ((await roomsCol.countDocuments()) === 0) {
    await roomsCol.bulkWrite(
      getDefaultRooms().map((room) => ({
        updateOne: {
          filter: { id: room.id },
          update: { $setOnInsert: room },
          upsert: true,
        },
      }))
    );
  }

  if ((await packagesCol.countDocuments()) === 0) {
    await packagesCol.bulkWrite(
      getDefaultPackages().map((pkg) => ({
        updateOne: {
          filter: { id: pkg.id },
          update: { $setOnInsert: pkg },
          upsert: true,
        },
      }))
    );
  }

  if ((await packageItemsCol.countDocuments()) === 0) {
    await packageItemsCol.bulkWrite(
      getDefaultPackageItems().map((item) => ({
        updateOne: {
          filter: { id: item.id },
          update: { $setOnInsert: item },
          upsert: true,
        },
      }))
    );
  }
}

declare global {
  var __cmsSeedPromise: Promise<void> | undefined;
}

async function ensureSeeded() {
  if (!globalThis.__cmsSeedPromise) {
    globalThis.__cmsSeedPromise = runSeed().catch((err) => {
      globalThis.__cmsSeedPromise = undefined;
      throw err;
    });
  }
  return globalThis.__cmsSeedPromise;
}

export async function getCmsData(includeInactive = false): Promise<CmsData> {
  try {
    await ensureSeeded();
    const db = await getDb();

    const settingsDoc = await db
      .collection<SiteSettingsDoc>("settings")
      .findOne({ _id: "site" });

    const roomFilter = includeInactive ? {} : { isActive: { $ne: false } };
    const packageFilter = includeInactive ? {} : { isActive: { $ne: false } };

    const [roomsDocs, packageDocs, packageItemDocs] = await Promise.all([
      db
        .collection<RoomDoc>("rooms")
        .find(roomFilter, { projection: { _id: 0 } })
        .sort({ order: 1, name: 1 })
        .toArray(),
      db
        .collection<PackageDoc>("packages")
        .find(packageFilter, { projection: { _id: 0 } })
        .sort({ order: 1, title: 1 })
        .toArray(),
      db
        .collection<PackageItemDoc>("package_items")
        .find(packageFilter, { projection: { _id: 0 } })
        .sort({ order: 1, title: 1 })
        .toArray(),
    ]);

    return {
      settings: settingsDoc ?? getDefaultSettings(),
      rooms: roomsDocs.length > 0 ? roomsDocs : getDefaultRooms(),
      packages: packageDocs.length > 0 ? packageDocs : getDefaultPackages(),
      packageItems:
        packageItemDocs.length > 0
          ? packageItemDocs
          : getDefaultPackageItems(),
      dbConnected: true,
      source: "mongodb",
    };
  } catch (error) {
    console.warn("[CMS] Falling back to static data:", error);
    return {
      settings: getDefaultSettings(),
      rooms: getDefaultRooms(),
      packages: getDefaultPackages(),
      packageItems: getDefaultPackageItems(),
      dbConnected: false,
      source: "fallback",
    };
  }
}

export async function saveSiteSettings(
  input: Omit<SiteSettingsDoc, "_id" | "updatedAt">
): Promise<SiteSettingsDoc> {
  const db = await getDb();
  const doc: SiteSettingsDoc = {
    ...input,
    _id: "site",
    phoneHref: `tel:${input.phoneDisplay.replace(/[^\d+]/g, "")}`,
    updatedAt: new Date().toISOString(),
  };
  await db
    .collection<SiteSettingsDoc>("settings")
    .updateOne({ _id: "site" }, { $set: doc }, { upsert: true });
  return doc;
}

export async function upsertRoom(room: RoomDoc): Promise<RoomDoc> {
  const db = await getDb();
  const clean: RoomDoc = {
    ...room,
    pricePerNight: Number(room.pricePerNight) || 0,
    priceFormatted: formatInrPrice(Number(room.pricePerNight) || 0),
    order: Number(room.order) || 1,
    isActive: room.isActive ?? true,
    updatedAt: new Date().toISOString(),
  };
  await db
    .collection<RoomDoc>("rooms")
    .updateOne({ id: clean.id }, { $set: clean }, { upsert: true });
  return clean;
}

export async function deleteRoom(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<RoomDoc>("rooms").deleteOne({ id });
  return res.deletedCount > 0;
}

export async function upsertPackage(pkg: PackageDoc): Promise<PackageDoc> {
  const db = await getDb();
  const clean: PackageDoc = {
    ...pkg,
    order: Number(pkg.order) || 1,
    isActive: pkg.isActive ?? true,
    updatedAt: new Date().toISOString(),
  };
  await db
    .collection<PackageDoc>("packages")
    .updateOne({ id: clean.id }, { $set: clean }, { upsert: true });
  return clean;
}

export async function deletePackage(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<PackageDoc>("packages").deleteOne({ id });
  return res.deletedCount > 0;
}

export async function upsertPackageItem(
  item: PackageItemDoc
): Promise<PackageItemDoc> {
  const db = await getDb();
  const cleanPrice = Number(item.price) || 0;
  const cleanSlug = (item.slug || item.id || item.title)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");

  const clean: PackageItemDoc = {
    ...item,
    id: item.id || `${item.categoryId}--${cleanSlug}`,
    slug: cleanSlug,
    price: cleanPrice,
    priceFormatted: formatInrPrice(cleanPrice),
    priceUnit: (item.priceUnit || "Per Person").trim(),
    order: Number(item.order) || 1,
    isActive: item.isActive ?? true,
    updatedAt: new Date().toISOString(),
  };

  await db
    .collection<PackageItemDoc>("package_items")
    .updateOne({ id: clean.id }, { $set: clean }, { upsert: true });
  return clean;
}

export async function deletePackageItem(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db
    .collection<PackageItemDoc>("package_items")
    .deleteOne({ id });
  return res.deletedCount > 0;
}

export async function createEnquiry(input: {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  room: string;
  message: string;
}): Promise<EnquiryDoc> {
  const db = await getDb();
  const doc = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: Number(input.guests) || 2,
    room: input.room || "Duplex Room",
    message: (input.message || "").trim(),
    status: "new" as EnquiryStatus,
    createdAt: new Date().toISOString(),
  };
  const res = await db.collection("enquiries").insertOne(doc);
  return {
    id: res.insertedId.toString(),
    ...doc,
  };
}

export async function listEnquiries(): Promise<EnquiryDoc[]> {
  const db = await getDb();
  const docs = await db
    .collection("enquiries")
    .find({})
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();

  return docs.map((d) => ({
    id: d._id.toString(),
    name: String(d.name ?? ""),
    phone: String(d.phone ?? ""),
    checkIn: String(d.checkIn ?? ""),
    checkOut: String(d.checkOut ?? ""),
    guests: Number(d.guests ?? 2),
    room: String(d.room ?? ""),
    message: String(d.message ?? ""),
    status: (d.status as EnquiryStatus) || "new",
    createdAt: String(d.createdAt ?? ""),
  }));
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<boolean> {
  const db = await getDb();
  const res = await db
    .collection("enquiries")
    .updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  return res.matchedCount > 0;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db
    .collection("enquiries")
    .deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount > 0;
}

export async function reseedDefaults(): Promise<void> {
  const db = await getDb();
  await db
    .collection<SiteSettingsDoc>("settings")
    .replaceOne({ _id: "site" }, getDefaultSettings(), { upsert: true });

  await db.collection("rooms").deleteMany({});
  await db.collection("rooms").insertMany(getDefaultRooms());

  await db.collection("packages").deleteMany({});
  await db.collection("packages").insertMany(getDefaultPackages());

  await db.collection("package_items").deleteMany({});
  await db.collection("package_items").insertMany(getDefaultPackageItems());
}
