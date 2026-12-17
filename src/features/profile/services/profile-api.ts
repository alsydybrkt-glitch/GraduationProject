import type { ProfileFormValues } from "../schemas/profile.schema";

export const profileApi = {
  /** Frontend-only: resolves locally. Point this at the profile endpoint when one exists. */
  update: async (values: ProfileFormValues): Promise<ProfileFormValues> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return values;
  },
};
