import { ForgotPasswordForm } from "@/features/recovery/components/forgot-password-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.forgotPassword");

export default function Page() {
  return <ForgotPasswordForm />;
}
