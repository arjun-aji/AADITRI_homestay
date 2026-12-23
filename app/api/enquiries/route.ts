import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createEnquiry, listEnquiries } from "@/lib/cms";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const enquiries = await listEnquiries();
    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error("[GET /api/enquiries]", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries from MongoDB." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      phone?: string;
      checkIn?: string;
      checkOut?: string;
      guests?: number | string;
      room?: string;
      message?: string;
    };

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const checkIn = String(body.checkIn || "");
    const checkOut = String(body.checkOut || "");
    const guests = Number(body.guests || 2);

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid name." },
        { status: 400 }
      );
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }
    if (!checkIn || !checkOut || checkOut < checkIn) {
      return NextResponse.json(
        { error: "Please select valid check-in and check-out dates." },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry({
      name,
      phone,
      checkIn,
      checkOut,
      guests: Number.isFinite(guests) ? guests : 2,
      room: String(body.room || "Duplex Room"),
      message: String(body.message || ""),
    });

    return NextResponse.json({ ok: true, enquiry }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/enquiries]", error);
    return NextResponse.json(
      { error: "Failed to save enquiry." },
      { status: 500 }
    );
  }
}
