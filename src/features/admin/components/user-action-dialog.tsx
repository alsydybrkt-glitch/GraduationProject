"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { Textarea, textControlClass } from "@/components/ui/textarea";
import { useValidationMessage } from "@/hooks/use-validation-message";
import { ApiError } from "@/lib/api/errors";

import { useUserAction } from "../hooks/use-admin";
import { noFieldSchema, passwordSchema, suspendSchema } from "../schemas/admin-dialog.schema";
import type { AdminUser, UserAction } from "../types/admin.types";

export interface PendingUserAction {
  user: AdminUser;
  action: UserAction;
}

interface UserActionDialogProps {
  pending: PendingUserAction | null;
  onClose: () => void;
}

interface UserActionFormValues {
  value: string;
}

export function UserActionDialog({ pending, onClose }: UserActionDialogProps) {
  return (
    <Dialog
      open={pending !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>{pending && <UserActionForm key={`${pending.user.id}-${pending.action}`} pending={pending} onClose={onClose} />}</DialogContent>
    </Dialog>
  );
}

interface UserActionFormProps {
  pending: PendingUserAction;
  onClose: () => void;
}

function UserActionForm({ pending, onClose }: UserActionFormProps) {
  const t = useTranslations("dashboard.admin.userDialog");
  const tc = useTranslations("common.actions");

  const validation = useValidationMessage();
  const mutation = useUserAction();

  const [serverError, setServerError] = useState<string | null>(null);

  const { user, action } = pending;
  const toAdmin = user.role !== "Admin";

  const schema = action === "suspend" ? suspendSchema : action === "role" ? passwordSchema : noFieldSchema;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserActionFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      value: "",
    },
  });

  const copy = getActionCopy({
    action,
    toAdmin,
    user,
    t,
  });

  const error = validation(errors.value?.message) ?? serverError;

  const clearServerError = () => {
    if (serverError) setServerError(null);
  };

  const valueField = register("value", {
    onChange: clearServerError,
  });

  const submit = handleSubmit(({ value }) => {
    setServerError(null);

    mutation.mutate(
      {
        id: user.id,
        action,
        reason: action === "suspend" ? value : undefined,
        password: action === "role" ? value : undefined,
      },
      {
        onSuccess: () => {
          toast.success(t(`success.${action}`));
          onClose();
        },
        onError: (error) => {
          setServerError(error instanceof ApiError && error.message === "last_admin" ? t("errors.lastAdmin") : t("errors.generic"));
        },
      },
    );
  });

  return (
    <form className="flex w-full flex-col gap-4" onSubmit={submit} noValidate>
      <div className="flex flex-col gap-2">
        <DialogTitle>{copy.title}</DialogTitle>
        <DialogDescription>{copy.body}</DialogDescription>
      </div>

      {action === "suspend" && (
        <div className="flex flex-col gap-2">
          <label className="lbl font-semibold" htmlFor="mreason">
            {t("suspend.reason")}
          </label>

          <Textarea id="mreason" rows={3} aria-invalid={Boolean(error)} aria-describedby={error ? "user-action-error" : undefined} disabled={mutation.isPending} {...valueField} />
        </div>
      )}

      {action === "role" && (
        <div className="flex flex-col gap-2">
          <label className="lbl font-semibold" htmlFor="mpw">
            {t("password")}
          </label>

          <input
            className={textControlClass}
            id="mpw"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "user-action-error" : undefined}
            disabled={mutation.isPending}
            {...valueField}
          />
        </div>
      )}

      {error && (
        <div id="user-action-error" className="border-danger/20 bg-danger/5 text-danger-text flex items-start gap-2 rounded-lg border p-3 text-sm" role="alert">
          <Icon name="alert" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <DialogClose asChild>
          <Button size="sm" disabled={mutation.isPending} className="w-full sm:w-auto">
            {tc("cancel")}
          </Button>
        </DialogClose>

        <Button type="submit" variant={copy.variant} size="sm" loading={mutation.isPending} className="w-full sm:w-auto">
          {copy.confirm}
        </Button>
      </div>
    </form>
  );
}

function getActionCopy({
  action,
  toAdmin,
  user,
  t,
}: {
  action: UserAction;
  toAdmin: boolean;
  user: AdminUser;
  t: ReturnType<typeof useTranslations<"dashboard.admin.userDialog">>;
}) {
  switch (action) {
    case "suspend":
      return {
        title: t("suspend.title", { name: user.name }),
        body: t("suspend.body"),
        confirm: t("suspend.confirm"),
        variant: "danger" as const,
      };

    case "reactivate":
      return {
        title: t("reactivate.title", { name: user.name }),
        body: t("reactivate.body"),
        confirm: t("reactivate.confirm"),
        variant: "primary" as const,
      };

    case "reset":
      return {
        title: t("reset.title"),
        body: t("reset.body", {
          email: user.email,
          minutes: 30,
        }),
        confirm: t("reset.confirm"),
        variant: "primary" as const,
      };

    case "role":
      return {
        title: t(toAdmin ? "roleToAdmin.title" : "roleToUser.title", { name: user.name }),
        body: t(toAdmin ? "roleToAdmin.body" : "roleToUser.body"),
        confirm: t("roleConfirm"),
        variant: "primary" as const,
      };
  }
}
