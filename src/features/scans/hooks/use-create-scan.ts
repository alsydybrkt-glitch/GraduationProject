"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { scansApi } from "../services/scans-api";

export function useCreateScan() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: scansApi.create,
    onSuccess: () => client.invalidateQueries({ queryKey: ["scans"] }),
  });
}
