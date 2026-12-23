import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getCmsData,
  reseedDefaults,
  saveSiteSettings,
  SiteSettingsDoc,
} from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData(true);
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Omit<
      SiteSettingsDoc,
      "_id" | "updatedAt"
    >;
    const saved = await saveSiteSettings(body);
    revalidatePath("/");
    return NextResponse.json({ ok: true, settings: saved });
  } catch (error) {
    console.error("[PUT /api/admin/settings]", error);
    return NextResponse.json(
      { error: "Failed to update site settings." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as { action?: string };
    if (body.action === "reseed") {
      await reseedDefaults();
      revalidatePath("/");
      const data = await getCmsData(true);
      return NextResponse.json({ ok: true, ...data });
    }
    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (error) {
    console.error("[POST /api/admin/settings]", error);
    return NextResponse.json(
      { error: "Failed to reseed defaults." },
      { status: 500 }
    );
  }
}
