import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData, PackageDoc, upsertPackage } from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData(true);
  return NextResponse.json({ packages: data.packages });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<PackageDoc>;
    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json(
        { error: "Package title is required." },
        { status: 400 }
      );
    }

    const id =
      String(body.id || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-") ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const pkg = await upsertPackage({
      id,
      title,
      subtitle: String(body.subtitle || "").trim(),
      duration: String(body.duration || "1 Day").trim(),
      description: String(body.description || "").trim(),
      image: {
        src: body.image?.src || "/images/pkg-varkala.jpg",
        alt: body.image?.alt || `${title} – Aaditri Villa Inn Varkala`,
      },
      order: Number(body.order) || 1,
      isActive: body.isActive ?? true,
    });

    revalidatePath("/");
    revalidatePath("/packages");
    revalidatePath(`/packages/${id}`);
    return NextResponse.json({ ok: true, pkg });
  } catch (error) {
    console.error("[POST /api/admin/packages]", error);
    return NextResponse.json(
      { error: "Failed to save package." },
      { status: 500 }
    );
  }
}
