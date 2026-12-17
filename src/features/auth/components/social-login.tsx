"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Icon } from "@/components/ui/icon";
import { buttonVariants } from "@/components/ui/button";

import { useErrorMessage } from "@/hooks/use-error-message";

import { useOAuthLogin } from "../hooks/use-oauth-login";

type OAuthProvider = "google" | "github";

export function SocialLogin() {
  const t = useTranslations("auth.social");

  const errorMessage = useErrorMessage();
  const oauth = useOAuthLogin();

  const start = (provider: OAuthProvider) => {
    oauth.mutate(provider, {
      onError: (error) => {
        toast.error(errorMessage(error));
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="text-muted-foreground before:border-border after:border-border flex items-center gap-3.5 text-sm before:flex-1 before:border-t before:content-[''] after:flex-1 after:border-t after:content-['']">
        {t("or")}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className={buttonVariants({
            variant: "outline",
            block: true,
          })}
          disabled={oauth.isPending}
          aria-busy={oauth.isPending}
          onClick={() => start("google")}
        >
          <span aria-hidden="true" className="bg-[linear-gradient(90deg,#4285F4,#EA4335,#FBBC05,#34A853)] bg-clip-text text-lg font-bold text-transparent">
            G
          </span>
          Google
        </button>

        <button
          type="button"
          className={buttonVariants({
            variant: "outline",
            block: true,
          })}
          disabled={oauth.isPending}
          aria-busy={oauth.isPending}
          onClick={() => start("github")}
        >
          <Icon name="globe" />
          GitHub
        </button>
      </div>
    </div>
  );
}
