"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";
import { cardVariants } from "@/components/ui/card";

import { useMaintenance } from "@/features/admin/hooks/use-maintenance";

import { useCreateScan } from "../../hooks/use-create-scan";
import { useVerifiedDomains } from "../../hooks/use-verified-domains";
import { useVerifyOwnership } from "../../hooks/use-verify-ownership";

import { NEW_SCAN_DEFAULTS, newScanSchema, type NewScanFormValues } from "../../schemas/new-scan.schema";

import type { VerificationMethod, VerificationStatus } from "../../types/scan.types";

import { OwnershipVerification } from "./ownership-verification";
import { ScanConfigStep } from "./scan-config-step";
import { ScanInfoPanel } from "./scan-info-panel";
import { ScanReviewStep } from "./scan-review-step";
import { ScanSetupStep } from "./scan-setup-step";
import { WizardSteps } from "./wizard-steps";

type WizardStep = 1 | 2 | 3;

const INITIAL_STEP: WizardStep = 1;

const INITIAL_VERIFICATION_METHOD: VerificationMethod = "dns";
const INITIAL_VERIFICATION_STATUS: VerificationStatus = "unverified";

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

export function NewScanWizard() {
  const t = useTranslations("scans.wizard");
  const router = useRouter();

  // Form
  const methods = useForm<NewScanFormValues>({
    resolver: zodResolver(newScanSchema),
    defaultValues: NEW_SCAN_DEFAULTS,
    mode: "onSubmit",
  });

  const url = useWatch({
    control: methods.control,
    name: "url",
  });

  // Wizard state
  const [step, setStep] = useState<WizardStep>(INITIAL_STEP);
  const [isVerifying, setIsVerifying] = useState(false);

  // Verification state
  const [method, setMethod] = useState<VerificationMethod>(INITIAL_VERIFICATION_METHOD);

  const [status, setStatus] = useState<VerificationStatus>(INITIAL_VERIFICATION_STATUS);

  // Derived values
  const hostname = getHostname(url ?? "");

  // Hooks
  const { isVerified, markVerified } = useVerifiedDomains();

  const verify = useVerifyOwnership();
  const create = useCreateScan();
  const maintenance = useMaintenance();

  // Step 1: Validate URL and check ownership
  async function handleSetupNext() {
    const isValid = await methods.trigger("url");

    if (!isValid) {
      methods.setFocus("url");
      return;
    }

    const host = getHostname(methods.getValues("url"));

    if (!isVerified(host)) {
      setIsVerifying(true);
      setStatus(INITIAL_VERIFICATION_STATUS);
      setMethod(INITIAL_VERIFICATION_METHOD);
      return;
    }

    setStep(2);
  }

  // Step 2: Validate scan configuration
  async function handleConfigNext() {
    const isValid = await methods.trigger("authorized");

    if (isValid) {
      setStep(3);
    }
  }

  // Ownership verification
  function handleOwnershipCheck() {
    if (!hostname) return;

    setStatus("pending");

    verify.mutate(
      {
        hostname,
        method,
      },
      {
        onSuccess: ({ verified }) => {
          if (!verified) {
            setStatus("failed");
            return;
          }

          markVerified(hostname);
          setIsVerifying(false);
          setStatus("verified");
          setStep(2);

          toast.success(t("domainVerified"));
        },

        onError: () => {
          setStatus("failed");
        },
      },
    );
  }

  // Verification method
  function handleMethodChange(nextMethod: VerificationMethod) {
    setMethod(nextMethod);
    setStatus(INITIAL_VERIFICATION_STATUS);
  }

  // Start scan
  function handleStartScan() {
    if (maintenance) {
      toast(t("paused"));
      return;
    }

    const { url, type, options, rate, depth } = methods.getValues();

    create.mutate(
      {
        url,
        type,
        options,
        rate,
        depth,
      },
      {
        onSuccess: ({ id }) => {
          toast.success(t("started"));

          const params = new URLSearchParams({
            url,
            type,
          });

          router.push(`/scans/${id}/progress?${params.toString()}`);
        },

        onError: () => {
          toast.error(t("startFailed"));
        },
      },
    );
  }

  // Navigation
  function handleBackToSetup() {
    setIsVerifying(false);
  }

  function handleBackToConfig() {
    setStep(2);
  }

  function handleBackToVerification() {
    setStep(1);
  }

  // Render current step
  function renderCurrentStep() {
    if (step === 1) {
      if (isVerifying) {
        return (
          <OwnershipVerification
            hostname={hostname}
            status={status}
            method={method}
            onMethodChange={handleMethodChange}
            onBack={handleBackToSetup}
            onCheck={handleOwnershipCheck}
          />
        );
      }

      return <ScanSetupStep onNext={() => void handleSetupNext()} />;
    }

    if (step === 2) {
      return <ScanConfigStep onBack={handleBackToVerification} onNext={() => void handleConfigNext()} />;
    }

    return <ScanReviewStep onBack={handleBackToConfig} onStart={handleStartScan} starting={create.isPending} />;
  }

  return (
    <FormProvider {...methods}>
      <WizardSteps step={step} />

      <div className={cn("grid gap-3.5 max-sm:gap-2.5", "grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]", "max-wide:grid-cols-[minmax(0,1fr)]")}>
        <div className={cn(cardVariants(), "p-5.5 max-sm:p-2")}>{renderCurrentStep()}</div>

        <ScanInfoPanel />
      </div>
    </FormProvider>
  );
}
