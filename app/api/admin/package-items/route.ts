import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData, PackageItemDoc, upsertPackageItem } from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData(true);
  return NextResponse.json({ packageItems: data.packageItems });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<PackageItemDoc>;
    const title = String(body.title || "").trim();
    const categoryId = String(body.categoryId || "").trim();
    if (!title || !categoryId) {
      return NextResponse.json(
        { error: "Package title and sub-group category are required." },
        { status: 400 }
      );
    }

    const slug =
      String(body.slug || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-|-$/g, "") ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const id = String(body.id || `${categoryId}--${slug}`).trim();

    const item = await upsertPackageItem({
      id,
      slug,
      categoryId,
      title,
      subtitle: String(body.subtitle || "").trim(),
      duration: String(body.duration || "1 Day").trim(),
      price: Math.max(0, Number(body.price) || 0),
      priceFormatted: "",
      priceUnit: String(body.priceUnit || "Per Person").trim(),
      location: String(body.location || "Varkala, Kerala").trim(),
      shortDescription: String(body.shortDescription || "").trim(),
      aboutHeading: String(body.aboutHeading || "").trim(),
      overview: String(body.overview || body.shortDescription || "").trim(),
      image: {
        src: body.image?.src || "/images/pkg-varkala.jpg",
        alt:
          body.image?.alt ||
          `${title} – Aaditri Villa Inn Varkala`,
      },
      gallery: Array.isArray(body.gallery)
        ? body.gallery.filter((g) => g?.src?.trim())
        : [],
      features: Array.isArray(body.features)
        ? body.features.filter((f) => f?.label?.trim())
        : [],
      whyChoose: Array.isArray(body.whyChoose)
        ? body.whyChoose.filter((w) => w?.title?.trim())
        : [],
      highlights: Array.isArray(body.highlights)
        ? body.highlights.map((s) => s.trim()).filter(Boolean)
        : [],
      inclusions: Array.isArray(body.inclusions)
        ? body.inclusions.map((s) => s.trim()).filter(Boolean)
        : [],
      exclusions: Array.isArray(body.exclusions)
        ? body.exclusions.map((s) => s.trim()).filter(Boolean)
        : [],
      itinerary: Array.isArray(body.itinerary)
        ? body.itinerary.filter((s) => s.title?.trim() || s.description?.trim())
        : [],
      order: Number(body.order) || 1,
      isActive: body.isActive ?? true,
    });

    revalidatePath("/");
    revalidatePath("/packages");
    revalidatePath(`/packages/${categoryId}`);
    revalidatePath(`/packages/${categoryId}/${item.slug}`);
    return NextResponse.json({ ok: true, item });
  } catch (error) {
    console.error("[POST /api/admin/package-items]", error);
    return NextResponse.json(
      { error: "Failed to save package." },
      { status: 500 }
    );
  }
}
