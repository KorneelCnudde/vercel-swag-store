// Which server the tests run against; shared by the config and the fixtures that depend on it.

/** `pnpm test:dev`: the running `next dev` server. */
export const devMode = !!process.env.PLAYWRIGHT_DEV;
/** A deployed site, e.g. a Vercel preview deployment. */
export const remoteBaseUrl = process.env.PLAYWRIGHT_BASE_URL;
/** `pnpm test:e2e`: Playwright starts `next start` itself. */
export const startsLocalServer = !devMode && !remoteBaseUrl;
