import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteRoom } from "@/lib/cms";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const deleted = await deleteRoom(id);
    if (!deleted) {
      return NextResponse.json({ error: "Room not found." }, { status: 404 });
    }
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/admin/rooms/[id]]", error);
    return NextResponse.json(
      { error: "Failed to delete room." },
      { status: 500 }
    );
  }
}
