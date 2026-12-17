"use client";

import { useMutation } from "@tanstack/react-query";

import { scansApi } from "../services/scans-api";

export function useVerifyOwnership() {
  return useMutation({ mutationFn: scansApi.verifyOwnership });
}
