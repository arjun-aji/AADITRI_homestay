import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData, RoomDoc, upsertRoom } from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getCmsData(true);
  return NextResponse.json({ rooms: data.rooms });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Partial<RoomDoc>;
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Room name is required." },
        { status: 400 }
      );
    }

    const id =
      String(body.id || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, "-") ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const room = await upsertRoom({
      id,
      name,
      pricePerNight: Number(body.pricePerNight) || 3500,
      priceFormatted: "",
      description: String(body.description || "").trim(),
      image: {
        src: body.image?.src || "/images/room-duplex.jpg",
        alt: body.image?.alt || `${name} at Aaditri Villa Inn Varkala`,
      },
      highlights: Array.isArray(body.highlights)
        ? body.highlights.filter(Boolean)
        : [],
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      order: Number(body.order) || 1,
      isActive: body.isActive ?? true,
    });

    revalidatePath("/");
    return NextResponse.json({ ok: true, room });
  } catch (error) {
    console.error("[POST /api/admin/rooms]", error);
    return NextResponse.json(
      { error: "Failed to save room." },
      { status: 500 }
    );
  }
}
