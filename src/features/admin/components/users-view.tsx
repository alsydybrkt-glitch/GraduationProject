"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

import { useAdminUsers } from "../hooks/use-admin";
import type { AdminRole, AdminUser, AdminUserStatus } from "../types/admin.types";
import { RolePill, UserStatusPill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { UserActionDialog, type PendingUserAction } from "./user-action-dialog";
import { cardVariants } from "@/components/ui/card";
import { avatarClass } from "@/components/ui/avatar";
import { fieldVariants } from "@/components/ui/input";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";
import { usersTableClass } from "@/components/ui/table";

const ROLES: ("All" | AdminRole)[] = ["All", "Admin", "User"];
const STATUSES: ("All" | AdminUserStatus)[] = ["All", "Active", "Suspended", "Unverified"];
const CURRENT_ADMIN_ID = "U-1002";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

function Chips<T extends string>({ label, options, value, onChange, labelOf }: { label: string; options: T[]; value: T; onChange: (v: T) => void; labelOf: (v: T) => string }) {
  return (
    <div className="fgroup flex flex-wrap items-center gap-2 [&_.vtabs_button]:px-3 [&_.vtabs_button]:py-1.5 max-sm:w-full [&>span]:text-xs [&>span]:font-semibold [&>span]:uppercase [&>span]:tracking-wide [&>span]:text-muted-foreground">
      <span>{label}</span>
      <div className={cn(pillTabsClass, "m-0")} role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" className={pillTabVariants({ active: value === o })} aria-pressed={value === o} onClick={() => onChange(o)}>
            {labelOf(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

export function UsersView() {
  const t = useTranslations("dashboard.admin");
  const tu = useTranslations("dashboard.admin.users");
  const format = useFormatter();
  const query = useAdminUsers();
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"All" | AdminRole>("All");
  const [status, setStatus] = useState<"All" | AdminUserStatus>("All");
  const [pending, setPending] = useState<PendingUserAction | null>(null);

  const rows = useMemo(() => {
    const term = q.toLowerCase();
    return (query.data ?? []).filter(
      (u) => (role === "All" || u.role === role) && (status === "All" || u.status === status) && (!term || `${u.name}${u.email}`.toLowerCase().includes(term)),
    );
  }, [query.data, q, role, status]);

  return (
    <AdminQuery query={query}>
      {() => (
        <div className={cardVariants()}>
          <div className="tbar mb-3.5 flex flex-wrap items-center gap-2.5 [&_.field]:h-11 [&_.field]:min-w-[min(100%,240px)] [&_.field]:flex-1">
            <label className={fieldVariants()}>
              <Icon name="search" />
              <input placeholder={tu("search")} aria-label={tu("searchAria")} autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
          </div>
          <div className="filters mb-1.5 flex flex-wrap gap-x-7 gap-y-2.5">
            <Chips label={tu("role")} options={ROLES} value={role} onChange={setRole} labelOf={(v) => (v === "All" ? t("filterAll") : t(`roles.${v}`))} />
            <Chips label={tu("status")} options={STATUSES} value={status} onChange={setStatus} labelOf={(v) => (v === "All" ? t("filterAll") : t(`userStatus.${v}`))} />
          </div>
          {rows.length ? (
            <>
              <div className="tw -mx-1 overflow-x-auto px-1">
                <table className={usersTableClass}>
                  <thead>
                    <tr>
                      <th>{tu("columns.user")}</th>
                      <th>{tu("columns.role")}</th>
                      <th>{tu("columns.status")}</th>
                      <th>{tu("columns.scans")}</th>
                      <th>{tu("columns.joined")}</th>
                      <th>{tu("columns.lastActive")}</th>
                      <th className="text-end">{tu("columns.actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((u) => (
                      <UserRow key={u.id} user={u} me={u.id === CURRENT_ADMIN_ID} onAction={(action) => setPending({ user: u, action })} />
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-muted-foreground text-center text-[12.5px] mt-3">
                {tu("showing", { count: format.number(rows.length, "integer"), total: format.number(1284, "integer") })}
              </p>
            </>
          ) : (
            <EmptyState icon="search" title={tu("empty.title")} description={tu("empty.description")} />
          )}
          <UserActionDialog pending={pending} onClose={() => setPending(null)} />
        </div>
      )}
    </AdminQuery>
  );
}

function UserRow({ user: u, me, onAction }: { user: AdminUser; me: boolean; onAction: (a: PendingUserAction["action"]) => void }) {
  const tu = useTranslations("dashboard.admin.users");
  const t = useTranslations("dashboard.admin");
  const format = useFormatter();
  const suspended = u.status === "Suspended";
  return (
    <tr>
      <td data-label={tu("columns.user")}>
        <div className="ucell flex min-w-0 items-center gap-2.5 text-start [&_small]:block [&_small]:text-muted-foreground [&_small]:whitespace-nowrap">
          <span className={avatarClass}>{initials(u.name)}</span>
          <span className="min-w-0">
            <b>
              {u.name}
              {me ? (
                <span className={cn("text-muted-foreground", "font-normal")}>
                  {" "}
                  {t("you")}
                </span>
              ) : null}
            </b>
            <small>{u.email}</small>
          </span>
        </div>
      </td>
      <td data-label={tu("columns.role")}>
        <RolePill value={u.role} />
      </td>
      <td data-label={tu("columns.status")}>
        <UserStatusPill value={u.status} />
      </td>
      <td className="tabular-nums" data-label={tu("columns.scans")}>
        {format.number(u.scans, "integer")}
      </td>
      <td data-label={tu("columns.joined")}>{format.dateTime(new Date(u.joined), "monthYear")}</td>
      <td data-label={tu("columns.lastActive")}>{u.lastActive ? format.dateTime(new Date(u.lastActive), "runDate") : tu("never")}</td>
      <td data-label={tu("columns.actions")}>
        <div className="acts flex flex-nowrap justify-end gap-1.5 max-sm:w-full max-sm:flex-wrap max-sm:[&_.btn]:flex-1 max-sm:[&_.btn]:px-1.5">
          <Button size="sm" disabled={me} title={me ? tu("noSelfSuspend") : undefined} onClick={() => onAction(suspended ? "reactivate" : "suspend")}>
            {suspended ? tu("reactivate") : tu("suspend")}
          </Button>
          <Button size="sm" aria-label={tu("resetAria", { name: u.name })} onClick={() => onAction("reset")}>
            {tu("reset")}
          </Button>
          <Button size="sm" disabled={me} title={me ? tu("noSelfRole") : undefined} onClick={() => onAction("role")}>
            {u.role === "Admin" ? tu("makeUser") : tu("makeAdmin")}
          </Button>
        </div>
      </td>
    </tr>
  );
}
