import { getLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";

export default async function ScanDetailPage({ params }: PageProps<"/[locale]/scans/[scanId]">) {
  const { scanId } = await params;
  redirect({ href: `/scans/${scanId}/results`, locale: await getLocale() });
}
