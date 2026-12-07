import { relative } from 'node:path';
import type { FullResult, Reporter, TestCase, TestError, TestResult } from '@playwright/test/reporter';

// Compact output for coding agents (used when CLAUDECODE is set): one summary line when everything passes, and per
// failure only what's needed to act on it. Keeps tool output, and so token cost, small.

const MAX_ERROR_LINES = 4;
// biome-ignore lint/suspicious/noControlCharactersInRegex: matches ANSI colour codes.
const ANSI = /\u001b\[[0-9;]*m/g;

const formatError = (error: TestError) => {
  const message = (error.message ?? error.value ?? 'Unknown error').replace(ANSI, '');
  const lines = message
    .split('\n')
    .filter((line) => line.trim())
    .slice(0, MAX_ERROR_LINES);
  const at = error.location ? `  at ${relative(process.cwd(), error.location.file)}:${error.location.line}` : '';
  return [...lines.map((line) => `  ${line.trim()}`), at].filter(Boolean).join('\n');
};

class AgentReporter implements Reporter {
  private readonly failures: string[] = [];
  private readonly counts = { passed: 0, failed: 0, flaky: 0, skipped: 0 };

  onTestEnd(test: TestCase, result: TestResult) {
    const outcome = test.outcome();
    if (outcome === 'expected') this.counts.passed++;
    if (outcome === 'flaky') this.counts.flaky++;
    if (outcome === 'skipped') this.counts.skipped++;
    if (outcome !== 'unexpected' || result.retry < test.retries) return;

    this.counts.failed++;
    const project = test.parent.project()?.name;
    const where = `${relative(process.cwd(), test.location.file)}:${test.location.line}`;
    const attachment = (name: string) => result.attachments.find((item) => item.name === name)?.path;
    // error-context.md holds the page's aria snapshot at the failure: readable text, far cheaper than a screenshot.
    const context = attachment('error-context');
    const trace = attachment('trace');
    this.failures.push(
      [
        `✘ ${project ? `[${project}] ` : ''}${where} › ${test.titlePath().slice(3).join(' › ')}`,
        ...result.errors.map(formatError),
        context ? `  page snapshot: ${relative(process.cwd(), context)}` : '',
        trace ? `  trace: pnpm exec playwright show-trace ${relative(process.cwd(), trace)}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }

  onError(error: TestError) {
    this.failures.push(`✘ ${formatError(error).trim()}`);
  }

  onEnd(result: FullResult) {
    const { passed, failed, flaky, skipped } = this.counts;
    const summary = [
      `${passed} passed`,
      failed && `${failed} failed`,
      flaky && `${flaky} flaky`,
      skipped && `${skipped} skipped`,
    ]
      .filter(Boolean)
      .join(', ');
    process.stdout.write(
      `${[...this.failures, `${result.status} · ${summary} · ${(result.duration / 1000).toFixed(1)}s`].join('\n\n')}\n`,
    );
  }

  printsToStdio() {
    return true;
  }
}

export default AgentReporter;
