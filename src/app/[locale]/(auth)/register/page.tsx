import { AuthAside } from "@/features/auth/components/auth-aside";
import { RegisterForm } from "@/features/auth/components/register-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.register");

export default function RegisterPage() {
  return (
    <>
      <AuthAside variant="register" />
      <RegisterForm />
    </>
  );
}
