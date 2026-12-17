import { ScanProgressView } from "@/features/scans/components/progress/scan-progress-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.scanProgress.title");

export default async function ScanProgressPage({ params, searchParams }: PageProps<"/[locale]/scans/[scanId]/progress">) {
  const { scanId } = await params;
  const query = await searchParams;
  const pick = (v: string | string[] | undefined, fallback: string) => (typeof v === "string" && v ? v : fallback);
  return <ScanProgressView scanId={scanId} url={pick(query.url, "https://example.com")} type={pick(query.type, "standard")} />;
}
