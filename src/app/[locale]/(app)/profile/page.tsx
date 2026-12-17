import { ProfileView } from "@/features/profile/components/profile-view";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pages.profile.title");

export default function ProfilePage() {
  return <ProfileView />;
}
