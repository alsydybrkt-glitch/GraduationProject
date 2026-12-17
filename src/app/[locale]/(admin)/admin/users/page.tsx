import { UsersView } from "@/features/admin/components/users-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.adminUsers.title");

export default function AdminUsersPage() {
  return <UsersView />;
}
