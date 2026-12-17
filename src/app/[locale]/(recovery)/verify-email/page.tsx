import { VerifyEmailForm } from "@/features/recovery/components/verify-email-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.verifyEmail");

export default function Page() {
  return <VerifyEmailForm />;
}
