import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deletePackageItem } from "@/lib/cms";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await context.params;
    const deleted = await deletePackageItem(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Package not found." },
        { status: 404 }
      );
    }
    revalidatePath("/");
    revalidatePath("/packages");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[DELETE /api/admin/package-items/[id]]", error);
    return NextResponse.json(
      { error: "Failed to delete package." },
      { status: 500 }
    );
  }
}
