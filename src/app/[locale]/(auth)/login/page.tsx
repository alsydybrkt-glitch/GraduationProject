import { Suspense } from "react";

import { SessionExpired } from "@/components/shared/feedback/session-expired";
import { AuthAside } from "@/features/auth/components/auth-aside";
import { LoginForm } from "@/features/auth/components/login-form";
import { pageTitle } from "@/i18n/metadata";

export const generateMetadata = pageTitle("pageTitles.login");

export default async function LoginPage({ searchParams }: PageProps<"/[locale]/login">) {
  const { expired } = await searchParams;
  // `?expired=1` is where the API client sends users after a 401, so they see why they were signed out.
  if (expired === "1") return <SessionExpired />;
  return (
    <>
      <AuthAside variant="login" />
      <Suspense>
        <LoginForm />
      </Suspense>
    </>
  );
}
