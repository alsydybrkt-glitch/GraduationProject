"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { pillTabVariants, pillTabsClass } from "@/components/ui/pill-tabs";
import { cn } from "@/lib/utils/cn";

import type { VerificationMethod, VerificationStatus } from "../../types/scan.types";

import { StepHeader } from "./step-header";

const TOKEN = "isc-a91f3c7d";

const METHODS: VerificationMethod[] = ["dns", "file", "meta"];

type RowLabel = "type" | "name" | "value" | "url" | "fileContent" | "metaHead";

interface VerificationRecord {
  rows: [RowLabel, string][];
  raw: string;
}

interface Props {
  hostname: string;
  status: VerificationStatus;
  method: VerificationMethod;
  onMethodChange: (method: VerificationMethod) => void;
  onBack: () => void;
  onCheck: () => void;
}


const STYLES = {
  section: "mt-5",

  sectionLabel: "mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",

  methods: "mb-5",

  instructions: ["rounded-xl border border-border", "bg-surface p-4 sm:p-5"].join(" "),

  instructionList: "mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground",

  instructionItem: "flex items-start gap-3",

  instructionNumber: ["flex size-6 shrink-0 items-center justify-center", "rounded-full border border-border", "bg-surface-inset", "text-xs font-semibold text-foreground"].join(
    " ",
  ),

  records: "overflow-hidden rounded-xl border border-border bg-surface",

  record: "flex min-w-0 items-start justify-between gap-3 px-4 py-3.5",

  recordLabel: "mb-1.5 block text-xs font-medium text-muted-foreground",

  recordValue: ["block min-w-0 break-all font-mono", "text-xs leading-relaxed text-foreground", "selection:bg-primary/20"].join(" "),

  copyAction: "mt-3",

  status: ["mt-5 flex flex-wrap items-center justify-between gap-3", "rounded-xl border border-border", "bg-surface px-4 py-3.5"].join(" "),

  statusInfo: "flex min-w-0 items-center gap-3",

  statusIcon: ["flex size-9 shrink-0 items-center justify-center", "rounded-lg bg-surface-inset", "text-muted-foreground"].join(" "),

  error: ["mt-3 flex items-start gap-3", "rounded-xl border border-border-danger", "bg-destructive/5 p-4", "text-sm leading-relaxed text-danger-text"].join(" "),

  note: ["mt-4 flex items-start gap-2", "text-xs leading-relaxed text-muted-foreground"].join(" "),

  actions: [
    "mt-7 flex items-center justify-between gap-3",
    "max-sm:sticky",
    "max-sm:bottom-[calc(78px+env(safe-area-inset-bottom,0px))]",
    "max-sm:z-20",
    "max-sm:bg-[linear-gradient(180deg,transparent,var(--surface)_28%)]",
    "max-sm:pt-[18px]",
    "max-sm:[&>button]:flex-1",
  ].join(" "),
} as const;


function recordFor(method: VerificationMethod, hostname: string): VerificationRecord {
  switch (method) {
    case "dns":
      return {
        rows: [
          ["type", "TXT"],
          ["name", hostname],
          ["value", `intelliscan-verify=${TOKEN}`],
        ],
        raw: `intelliscan-verify=${TOKEN}`,
      };

    case "file":
      return {
        rows: [
          ["url", `https://${hostname}/.well-known/intelliscan-${TOKEN}.txt`],
          ["fileContent", TOKEN],
        ],
        raw: TOKEN,
      };

    case "meta": {
      const tag = `<meta name="intelliscan-verify" content="${TOKEN}">`;

      return {
        rows: [["metaHead", tag]],
        raw: tag,
      };
    }
  }
}


function VerificationMethods({ method, onMethodChange }: Pick<Props, "method" | "onMethodChange">) {
  const t = useTranslations("scans.wizard.ownership");

  return (
    <div className={pillTabsClass} role="group" aria-label={t("methodLabel")}>
      {METHODS.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={method === item}
          className={pillTabVariants({
            active: method === item,
          })}
          onClick={() => onMethodChange(item)}
        >
          {t(`methods.${item}`)}
        </button>
      ))}
    </div>
  );
}


function VerificationInstructions({ method }: { method: VerificationMethod }) {
  const t = useTranslations("scans.wizard.ownership");

  return (
    <section className={STYLES.instructions}>
      <div className={STYLES.sectionLabel}>
        <Icon name="info" aria-hidden="true" />
        {t("methodLabel")}
      </div>

      <ol className={STYLES.instructionList}>
        <li className={STYLES.instructionItem}>
          <span className={STYLES.instructionNumber}>1</span>

          <span>
            {t("stepAdd", {
              where: t(`where.${method}`),
            })}
          </span>
        </li>

        <li className={STYLES.instructionItem}>
          <span className={STYLES.instructionNumber}>2</span>

          <span>{t("stepWait")}</span>
        </li>
      </ol>
    </section>
  );
}


function VerificationRecords({ rows }: { rows: VerificationRecord["rows"] }) {
  const t = useTranslations("scans.wizard.ownership");

  return (
    <div className={STYLES.section}>
      <div className={STYLES.sectionLabel}>
        <Icon name="code" aria-hidden="true" />
        {t("copyValue")}
      </div>

      <div className={STYLES.records}>
        {rows.map(([label, value], index) => (
          <div key={label} className={cn(STYLES.record, index !== rows.length - 1 && "border-border border-b")}>
            <div className="min-w-0 flex-1">
              <small className={STYLES.recordLabel}>{t(`rows.${label}`)}</small>

              <code className={STYLES.recordValue}>{value}</code>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


const STATUS_CONFIG: Record<
  VerificationStatus,
  {
    variant: "brand" | "neutral" | "success" | "danger";
    label: "pending" | "failed" | "verified" | "unverified";
    dot: string;
  }
> = {
  pending: {
    variant: "brand",
    label: "pending",
    dot: "animate-pulse",
  },

  failed: {
    variant: "danger",
    label: "failed",
    dot: "",
  },

  verified: {
    variant: "success",
    label: "verified",
    dot: "",
  },

  unverified: {
    variant: "neutral",
    label: "unverified",
    dot: "",
  },
};

function StatusChip({ status }: { status: VerificationStatus }) {
  const t = useTranslations("scans.wizard.ownership.statuses");

  const config = STATUS_CONFIG[status];

  return (
    <Badge variant={config.variant} className="inline-flex items-center gap-2">
      <i className={cn("size-2 rounded-full bg-current", config.dot)} />

      {t(config.label)}
    </Badge>
  );
}



function VerificationStatusSection({ status }: { status: VerificationStatus }) {
  const t = useTranslations("scans.wizard.ownership");

  return (
    <div className={STYLES.status} aria-live="polite" aria-atomic="true">
      <div className={STYLES.statusInfo}>
        <div className={STYLES.statusIcon}>
          <Icon name="shieldcheck" aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <p className="text-foreground text-sm font-semibold">{t("status")}</p>
        </div>
      </div>

      <StatusChip status={status} />
    </div>
  );
}



function VerificationError({ method }: { method: VerificationMethod }) {
  const t = useTranslations("scans.wizard.ownership");

  return (
    <div className={STYLES.error} role="alert">
      <Icon name="alert" className="mt-0.5 shrink-0" aria-hidden="true" />

      <div className="min-w-0">
        <p className="font-semibold">{t("errorDns") && t("status")}</p>

        <p className="mt-1">{method === "dns" ? t("errorDns") : t("errorOther")}</p>
      </div>
    </div>
  );
}


export function OwnershipVerification({ hostname, status, method, onMethodChange, onBack, onCheck }: Props) {
  const t = useTranslations("scans.wizard.ownership");
  const tc = useTranslations("common");

  const { rows, raw } = recordFor(method, hostname);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timeout = window.setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(raw);

      setCopied(true);

      toast.success(t("copied"));
    } catch {
      toast.error(t("copyUnavailable"));
    }
  }

  return (
    <>
      <StepHeader
        icon="shieldcheck"
        title={t("title")}
        divider="tight"
        description={t.rich("description", {
          hostname,
          host: (chunks) => <b className="text-foreground break-all">{chunks}</b>,
        })}
      />

      <div className={STYLES.methods}>
        <VerificationMethods
          method={method}
          onMethodChange={(nextMethod) => {
            if (nextMethod !== method) setCopied(false);
            onMethodChange(nextMethod);
          }}
        />
      </div>

      <VerificationInstructions method={method} />

      <VerificationRecords rows={rows} />

      <div className={STYLES.copyAction}>
        <Button size="sm" variant="outline" onClick={() => void handleCopy()} aria-live="polite">
          <Icon name={copied ? "check" : "copy"} aria-hidden="true" />

          {copied ? t("copied") : t("copyValue")}
        </Button>
      </div>

      <VerificationStatusSection status={status} />

      {status === "failed" && <VerificationError method={method} />}

      <p className={STYLES.note}>
        <Icon name="info" className="mt-0.5 shrink-0" aria-hidden="true" />

        <span>{t("note")}</span>
      </p>

      <div className={STYLES.actions}>
        <Button variant="outline" onClick={onBack}>
          <Icon name="arrowL" aria-hidden="true" />

          {tc("actions.back")}
        </Button>

        <Button className="min-w-0 flex-1" variant="primary" onClick={onCheck} disabled={status === "pending"}>
          <Icon name="refresh" aria-hidden="true" />

          {t("check")}
        </Button>
      </div>
    </>
  );
}
