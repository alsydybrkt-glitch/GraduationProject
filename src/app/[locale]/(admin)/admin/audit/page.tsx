import { AuditView } from "@/features/admin/components/audit-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.auditLog");

export default function AdminAuditPage() {
  return <AuditView />;
}
