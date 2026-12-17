import { connection } from "next/server";

/** Demo target for the "500" card on the States page. It fails on purpose so `app/error.tsx` renders. */
export default async function ServerErrorDemoPage(): Promise<never> {
  // Opt out of prerendering: this page must fail per request, not at build time.
  await connection();
  throw new Error("Demo server error");
}
