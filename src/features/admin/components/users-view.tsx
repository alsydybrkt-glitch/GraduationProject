"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";

import { EmptyState } from "@/components/shared/feedback/empty-state";
import { ResponsiveGrid } from "@/components/layouts/responsive-grid";
import { avatarClass } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Icon } from "@/components/ui/icon";
import { fieldVariants } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";

import { useAdminUsers } from "../hooks/use-admin";
import type { AdminRole, AdminUser, AdminUserStatus } from "../types/admin.types";

import { RolePill, UserStatusPill } from "./admin-pills";
import { AdminQuery } from "./admin-states";
import { AdminStatCard, type AdminStatCardProps } from "./admin-stat-card";
import { AdminTableFrame, adminTableClass, adminTableHeaderCellClass, adminTableHeaderRowClass, adminTableRowClass } from "./admin-table";
import { UserActionDialog, type PendingUserAction } from "./user-action-dialog";

const ROLES: ("All" | AdminRole)[] = ["All", "Admin", "User", "Customer"];

const STATUSES: ("All" | AdminUserStatus)[] = ["All", "Active", "Suspended", "Unverified"];

const CURRENT_ADMIN_ID = "U-1002";
const PAGE_SIZE = 10;

type UserRoleFilter = "All" | AdminRole;
type UserStatusFilter = "All" | AdminUserStatus;

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function UsersStatistics({ users }: { users: AdminUser[] }) {
  const tu = useTranslations("dashboard.admin.users");

  const statistics = [
    {
      label: tu("stats.total"),
      value: users.length,
      icon: "users",
      variant: "primary",
    },
    {
      label: tu("stats.active"),
      value: users.filter((user) => user.status === "Active").length,
      icon: "check",
      variant: "success",
    },
    {
      label: tu("stats.suspended"),
      value: users.filter((user) => user.status === "Suspended").length,
      icon: "clock",
      variant: "warning",
    },
    {
      label: tu("stats.unverified"),
      value: users.filter((user) => user.status === "Unverified").length,
      icon: "shield",
      variant: "info",
    },
  ] satisfies AdminStatCardProps[];

  return (
    <ResponsiveGrid columns={{ base: 2, md: 3, wide: 4 }} role="region" aria-label={tu("statistics")}>
      {statistics.map((stat) => (
        <AdminStatCard key={stat.label} {...stat} />
      ))}
    </ResponsiveGrid>
  );
}

interface UsersToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  role: UserRoleFilter;
  onRoleChange: (value: UserRoleFilter) => void;
  status: UserStatusFilter;
  onStatusChange: (value: UserStatusFilter) => void;
  onReset: () => void;
}

function UsersToolbar({ query, onQueryChange, role, onRoleChange, status, onStatusChange, onReset }: UsersToolbarProps) {
  const t = useTranslations("dashboard.admin");
  const tu = useTranslations("dashboard.admin.users");

  const hasFilters = query.trim().length > 0 || role !== "All" || status !== "All";

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <label className={cn(fieldVariants(), "h-11 w-full rounded-xl lg:flex-1", "focus-within:border-primary focus-within:ring-primary/10 focus-within:ring-2")}>
        <Icon name="search" className="size-4 shrink-0" />

        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={tu("search")} aria-label={tu("searchAria")} autoComplete="off" />

        {query && (
          <button type="button" onClick={() => onQueryChange("")} className="text-muted-foreground hover:text-foreground text-lg" aria-label="Clear search">
            ×
          </button>
        )}
      </label>

      <select
        value={role}
        onChange={(event) => onRoleChange(event.target.value as UserRoleFilter)}
        aria-label={tu("role")}
        className={cn(fieldVariants(), "h-11 w-full rounded-xl px-3 text-sm lg:w-40")}
      >
        {ROLES.map((item) => (
          <option key={item} value={item}>
            {item === "All" ? t("filterAll") : t(`roles.${item}`)}
          </option>
        ))}
      </select>

      <select
        value={status}
        onChange={(event) => onStatusChange(event.target.value as UserStatusFilter)}
        aria-label={tu("status")}
        className={cn(fieldVariants(), "h-11 w-full rounded-xl px-3 text-sm lg:w-44")}
      >
        {STATUSES.map((item) => (
          <option key={item} value={item}>
            {item === "All" ? t("filterAll") : t(`userStatus.${item}`)}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className={cn(
          "flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-4",
          "border-border bg-card text-muted-foreground text-sm font-medium",
          "hover:border-primary/30 hover:text-primary transition-colors",
          "disabled:pointer-events-none disabled:opacity-40",
        )}
      >
        <Icon name="refresh" className="size-4" />
        <span>{tu("resetFilters")}</span>
      </button>
    </div>
  );
}

function UserAvatar({ name }: { name: string }) {
  return (
    <div
      className={cn(avatarClass, "bg-primary/10 text-primary border-primary/15", "flex size-10 shrink-0 items-center justify-center rounded-full border", "text-xs font-bold")}
      aria-hidden="true"
    >
      {getInitials(name)}
    </div>
  );
}

function UserIdentity({ user, me }: { user: AdminUser; me: boolean }) {
  const t = useTranslations("dashboard.admin");

  return (
    <div className="flex min-w-0 items-center gap-3">
      <UserAvatar name={user.name} />

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-foreground truncate text-sm font-semibold">{user.name}</p>

          {me && <span className="bg-primary/10 text-primary shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold">{t("you")}</span>}
        </div>

        <p className="text-muted-foreground mt-0.5 truncate text-xs">{user.email}</p>
      </div>
    </div>
  );
}

interface UserActionsProps {
  user: AdminUser;
  onAction: (user: AdminUser, action: PendingUserAction["action"]) => void;
}

function UserActions({ user, onAction }: UserActionsProps) {
  const tu = useTranslations("dashboard.admin.users");

  const me = user.id === CURRENT_ADMIN_ID;
  const suspended = user.status === "Suspended";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={tu("actionsAria", { name: user.name })}
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border",
            "border-border bg-card text-muted-foreground",
            "hover:border-primary/30 hover:text-primary transition-colors",
          )}
        >
          <span className="text-lg leading-none" aria-hidden="true">
            ···
          </span>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem disabled={me} onSelect={() => onAction(user, suspended ? "reactivate" : "suspend")} className="cursor-pointer text-sm">
          {suspended ? tu("reactivate") : tu("suspend")}
        </DropdownMenuItem>

        <DropdownMenuItem onSelect={() => onAction(user, "reset")} className="cursor-pointer text-sm">
          {tu("reset")}
        </DropdownMenuItem>

        <DropdownMenuItem disabled={me} onSelect={() => onAction(user, "role")} className="cursor-pointer text-sm">
          {user.role === "Admin" ? tu("makeUser") : tu("makeAdmin")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

interface UsersTableProps {
  users: AdminUser[];
  onAction: (user: AdminUser, action: PendingUserAction["action"]) => void;
}

function UsersTable({ users, onAction }: UsersTableProps) {
  const tu = useTranslations("dashboard.admin.users");
  const format = useFormatter();

  return (
    <AdminTableFrame>
      {users.length > 0 ? (
        <table className={cn(adminTableClass, "sm:min-w-[900px]")}>
          <thead>
            <tr className={adminTableHeaderRowClass}>
              <th className={cn(adminTableHeaderCellClass, "sm:ps-5")}>{tu("columns.user")}</th>

              <th className={adminTableHeaderCellClass}>{tu("role")}</th>

              <th className={adminTableHeaderCellClass}>{tu("status")}</th>

              <th className={adminTableHeaderCellClass}>{tu("columns.scans")}</th>

              <th className={adminTableHeaderCellClass}>{tu("columns.joined")}</th>

              <th className={adminTableHeaderCellClass}>{tu("columns.lastActive")}</th>

              <th className={cn(adminTableHeaderCellClass, "text-end")}>{tu("columns.actions")}</th>
            </tr>
          </thead>

          <tbody className="divide-border divide-y">
            {users.map((user) => (
              <tr key={user.id} className={adminTableRowClass}>
                <td data-label={tu("columns.user")} className="sm:ps-5">
                  <UserIdentity user={user} me={user.id === CURRENT_ADMIN_ID} />
                </td>

                <td data-label={tu("role")}>
                  <RolePill value={user.role} />
                </td>

                <td data-label={tu("status")}>
                  <UserStatusPill value={user.status} />
                </td>

                <td data-label={tu("columns.scans")} className="text-foreground text-sm font-medium tabular-nums">
                  {format.number(user.scans, "integer")}
                </td>

                <td data-label={tu("columns.joined")} className="text-muted-foreground text-sm">
                  {format.dateTime(new Date(user.joined), "monthYear")}
                </td>

                <td data-label={tu("columns.lastActive")} className="text-muted-foreground text-sm">
                  {user.lastActive ? format.dateTime(new Date(user.lastActive), "runDate") : tu("never")}
                </td>

                <td data-label={tu("columns.actions")}>
                  <div className="flex justify-end">
                    <UserActions user={user} onAction={onAction} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="py-12">
          <EmptyState icon="search" title={tu("empty.title")} description={tu("empty.description")} />
        </div>
      )}
    </AdminTableFrame>
  );
}

interface UsersPaginationProps {
  total: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

function UsersPagination({ total, page, pageSize, onPageChange }: UsersPaginationProps) {
  const tu = useTranslations("dashboard.admin.users");
  const format = useFormatter();

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const visiblePages = Array.from({ length: totalPages }, (_, index) => index + 1).filter((number) => number === 1 || number === totalPages || Math.abs(number - page) <= 1);

  return (
    <div className="border-border flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted-foreground text-xs font-medium">
        {tu("pagination.showing", {
          start: format.number(start),
          end: format.number(end),
          total: format.number(total),
        })}
      </p>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          aria-label={tu("pagination.previous")}
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border",
            "border-border text-muted-foreground transition-colors",
            "hover:border-primary/30 hover:text-primary",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <Icon name="chevL" className="size-4" />
        </button>

        {visiblePages.map((number, index) => (
          <div key={number} className="flex items-center gap-2">
            {index > 0 && visiblePages[index - 1] !== number - 1 && <span className="text-muted-foreground text-xs">...</span>}

            <button
              type="button"
              aria-current={page === number ? "page" : undefined}
              onClick={() => onPageChange(number)}
              className={cn(
                "size-9 rounded-lg text-xs font-semibold transition-colors",
                page === number ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {format.number(number)}
            </button>
          </div>
        ))}

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label={tu("pagination.next")}
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border",
            "border-border text-muted-foreground transition-colors",
            "hover:border-primary/30 hover:text-primary",
            "disabled:pointer-events-none disabled:opacity-40",
          )}
        >
          <Icon name="chevR" className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function UsersView() {
  const query = useAdminUsers();

  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRoleFilter>("All");
  const [status, setStatus] = useState<UserStatusFilter>("All");
  const [page, setPage] = useState(1);
  const [pending, setPending] = useState<PendingUserAction | null>(null);

  const allUsers = useMemo(() => query.data ?? [], [query.data]);

  const rows = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();

    return allUsers.filter((user) => {
      const matchesRole = role === "All" || user.role === role;
      const matchesStatus = status === "All" || user.status === status;

      const matchesSearch = !term || `${user.name} ${user.email}`.toLocaleLowerCase().includes(term);

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [allUsers, search, role, status]);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;

    return rows.slice(start, start + PAGE_SIZE);
  }, [rows, currentPage]);

  const resetFilters = () => {
    setSearch("");
    setRole("All");
    setStatus("All");
    setPage(1);
  };

  const handleAction = (user: AdminUser, action: PendingUserAction["action"]) => {
    setPending({ user, action });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleRoleChange = (value: UserRoleFilter) => {
    setRole(value);
    setPage(1);
  };

  const handleStatusChange = (value: UserStatusFilter) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <AdminQuery query={query}>
      {() => (
        <>
          <section className="space-y-5">
            <UsersStatistics users={allUsers} />

            <div className="border-border bg-card rounded-xl border p-3 sm:p-4">
              <UsersToolbar
                query={search}
                onQueryChange={handleSearchChange}
                role={role}
                onRoleChange={handleRoleChange}
                status={status}
                onStatusChange={handleStatusChange}
                onReset={resetFilters}
              />
            </div>

            <UsersTable users={paginatedUsers} onAction={handleAction} />

            {rows.length > 0 && <UsersPagination total={rows.length} page={currentPage} pageSize={PAGE_SIZE} onPageChange={setPage} />}
          </section>

          <UserActionDialog pending={pending} onClose={() => setPending(null)} />
        </>
      )}
    </AdminQuery>
  );
}
