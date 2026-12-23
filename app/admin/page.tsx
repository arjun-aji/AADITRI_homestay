import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getCloudinaryStatus, listMediaLibrary } from "@/lib/cloudinary";
import { getCmsData, listEnquiries } from "@/lib/cms";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [cmsData, enquiries, media] = await Promise.all([
    getCmsData(true),
    listEnquiries().catch(() => []),
    listMediaLibrary(),
  ]);

  const cloudinaryStatus = getCloudinaryStatus();

  return (
    <AdminDashboardClient
      username={session.username}
      initialSettings={cmsData.settings}
      initialRooms={cmsData.rooms}
      initialPackages={cmsData.packages}
      initialPackageItems={cmsData.packageItems}
      initialEnquiries={enquiries}
      initialMedia={media}
      dbConnected={cmsData.dbConnected}
      cloudinaryStatus={cloudinaryStatus}
    />
  );
}
