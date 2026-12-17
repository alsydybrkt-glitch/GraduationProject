/** Prototype demo values. Shown while the app runs frontend-only (no API configured). */
export const IS_DEMO = !process.env.NEXT_PUBLIC_API_URL;

export const DEMO_CREDENTIALS = { email: "ahmed.hassan@email.com", password: "prototype123" } as const;
