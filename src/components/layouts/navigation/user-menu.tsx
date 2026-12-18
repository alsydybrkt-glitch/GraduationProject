"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Icon } from "@/components/ui/icon";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { IS_DEMO } from "@/config/demo.config";
import { authApi } from "@/features/auth/services/auth-api";
import type { CurrentUser } from "@/features/auth/types/auth.types";
import { useErrorMessage } from "@/hooks/use-error-message";
import { Link, useRouter } from "@/i18n/navigation";
import { userAvatarClass } from "@/components/ui/avatar";

export function UserMenu({ user, showAdminLink }: { user: CurrentUser; showAdminLink: boolean }) {
  const t = useTranslations("navigation.userMenu");
  const errorMessage = useErrorMessage();
  const router = useRouter();
  const queryClient = useQueryClient();
  const isAdmin = user.role === "admin";

  const logout = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      queryClient.clear();
      router.push("/login");
      router.refresh();
    },
    onError: (error) => toast(errorMessage(error)),
  });

  // Prototype-only role switch, backed by the dev auth stand-in.
  const switchRole = useMutation({
    mutationFn: (role: "user" | "admin") => authApi.switchRole(role),
    onSuccess: (_data, role) => {
      router.push(role === "admin" ? "/admin" : "/dashboard");
      router.refresh();
    },
    onError: (error) => toast(errorMessage(error)),
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="usr flex items-center gap-2.5 rounded-card border border-border bg-surface py-1 ps-1 pe-3 max-shell:p-1 max-shell:[&_div]:hidden max-2xs:p-0.75 max-xs:[&>.ico]:hidden"
        >
          <span className={userAvatarClass}>
            <Icon name="user" />
          </span>
          <div className="text-start">
            <b className="block text-[13.5px] leading-[1.15]">{user.name}</b>
            <small className="text-xs text-muted-foreground">{isAdmin ? t("roleAdmin") : t("roleUser")}</small>
          </div>
          <Icon name="chevD" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild>
          <Link href="/profile">
            <Icon name="user" />
            {t("profile")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Icon name="gear" />
            {t("settings")}
          </Link>
        </DropdownMenuItem>
        {isAdmin && showAdminLink ? (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <Icon name="shield" />
              {t("adminConsole")}
            </Link>
          </DropdownMenuItem>
        ) : null}
        {IS_DEMO ? (
          <DropdownMenuItem asChild>
            <button type="button" onClick={() => switchRole.mutate(isAdmin ? "user" : "admin")}>
              <Icon name={isAdmin ? "user" : "shield"} />
              {isAdmin ? t("switchToUser") : t("switchToAdmin")}
            </button>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator asChild>
          <hr />
        </DropdownMenuSeparator>
        <DropdownMenuItem asChild>
          <button type="button" onClick={() => logout.mutate()}>
            <Icon name="logout" />
            {t("logout")}
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
