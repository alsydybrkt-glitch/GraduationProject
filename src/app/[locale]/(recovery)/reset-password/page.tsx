import { Suspense } from "react";

import { ResetPasswordForm } from "@/features/recovery/components/reset-password-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.resetPassword");

export default function Page() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
