"use client";

import { useMutation } from "@tanstack/react-query";

import { profileApi } from "../services/profile-api";

export function useUpdateProfile() {
  return useMutation({ mutationFn: profileApi.update });
}
