"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { ApiError } from "@/lib/api/errors";

import { useUserAction } from "../hooks/use-admin";
import { noFieldSchema, passwordSchema, suspendSchema } from "../schemas/admin-dialog.schema";
import type { AdminUser, UserAction } from "../types/admin.types";
import { Textarea, textControlClass } from "@/components/ui/textarea";

export interface PendingUserAction {
  user: AdminUser;
  action: UserAction;
}

export function UserActionDialog({ pending, onClose }: { pending: PendingUserAction | null; onClose: () => void }) {
  return (
    <Dialog open={pending != null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>{pending ? <Body key={`${pending.user.id}-${pending.action}`} pending={pending} onClose={onClose} /> : null}</DialogContent>
    </Dialog>
  );
}

function Body({ pending, onClose }: { pending: PendingUserAction; onClose: () => void }) {
  const t = useTranslations("dashboard.admin.userDialog");
  const tc = useTranslations("common.actions");
  const validation = useValidationMessage();
  const { user, action } = pending;
  const mutation = useUserAction();
  const [serverError, setServerError] = useState<string | null>(null);
  const schema = action === "suspend" ? suspendSchema : action === "role" ? passwordSchema : noFieldSchema;
  const { register, handleSubmit, formState } = useForm<{ value: string }>({ resolver: zodResolver(schema), defaultValues: { value: "" } });
  const toAdmin = user.role !== "Admin";

  const copy = useMemo(() => {
    switch (action) {
      case "suspend":
        return { title: t("suspend.title", { name: user.name }), body: t("suspend.body"), confirm: t("suspend.confirm"), variant: "danger" as const };
      case "reactivate":
        return { title: t("reactivate.title", { name: user.name }), body: t("reactivate.body"), confirm: t("reactivate.confirm"), variant: "primary" as const };
      case "reset":
        return { title: t("reset.title"), body: t("reset.body", { email: user.email, minutes: 30 }), confirm: t("reset.confirm"), variant: "primary" as const };
      case "role":
        return {
          title: t(toAdmin ? "roleToAdmin.title" : "roleToUser.title", { name: user.name }),
          body: t(toAdmin ? "roleToAdmin.body" : "roleToUser.body"),
          confirm: t("roleConfirm"),
          variant: "primary" as const,
        };
    }
  }, [action, user, toAdmin, t]);

  const submit = handleSubmit(({ value }) => {
    setServerError(null);
    mutation.mutate(
      { id: user.id, action, reason: action === "suspend" ? value : undefined, password: action === "role" ? value : undefined },
      {
        onSuccess: () => {
          toast.success(t(`success.${action}`));
          onClose();
        },
        onError: (error) =>
          setServerError(error instanceof ApiError && error.message === "last_admin" ? t("errors.lastAdmin") : t("errors.generic")),
      },
    );
  });

  const error = validation(formState.errors.value?.message) ?? serverError;

  return (
    <form className="flex flex-col gap-3.5" onSubmit={submit} noValidate>
      <DialogTitle>{copy.title}</DialogTitle>
      <DialogDescription>{copy.body}</DialogDescription>
      {action === "suspend" ? (
        <div>
          <label className="lbl mb-2 block font-semibold" htmlFor="mreason">
            {t("suspend.reason")}
          </label>
          <Textarea id="mreason" rows={3} aria-invalid={error ? true : undefined} {...register("value")} />
        </div>
      ) : null}
      {action === "role" ? (
        <div>
          <label className="lbl mb-2 block font-semibold" htmlFor="mpw">
            {t("password")}
          </label>
          <input className={textControlClass} id="mpw" type="password" autoComplete="current-password" aria-invalid={error ? true : undefined} {...register("value")} />
        </div>
      ) : null}
      {error ? (
        <div className="help-err mt-2 flex items-center gap-2 text-sm text-danger-text" role="alert">
          <Icon name="alert" />
          {error}
        </div>
      ) : null}
      <div className="flex gap-2.5 justify-end flex-wrap">
        <DialogClose asChild>
          <Button size="sm">{tc("cancel")}</Button>
        </DialogClose>
        <Button type="submit" variant={copy.variant} size="sm" loading={mutation.isPending}>
          {copy.confirm}
        </Button>
      </div>
    </form>
  );
}
