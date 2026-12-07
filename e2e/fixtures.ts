import { test as base, expect } from '@playwright/test';

// Specs import `test` and `expect` from here, not from @playwright/test (Biome enforces it), so the guard below applies.

type Fixtures = {
  /** Option: set `test.use({ allowPageErrors: true })` in specs that throw in the browser on purpose. */
  allowPageErrors: boolean;
  pageErrorGuard: undefined;
};

export { expect };

export const test = base.extend<Fixtures>({
  allowPageErrors: [false, { option: true }],
  // Fails any test whose pages throw an uncaught error, in every tab of the test's browser context.
  pageErrorGuard: [
    async ({ context, allowPageErrors }, use) => {
      const errors: string[] = [];
      context.on('weberror', (webError) => errors.push(`${webError.page()?.url()}: ${webError.error().message}`));
      await use(undefined);
      if (!allowPageErrors) expect(errors, 'uncaught errors in the browser').toEqual([]);
    },
    { auto: true, box: true },
  ],
});
