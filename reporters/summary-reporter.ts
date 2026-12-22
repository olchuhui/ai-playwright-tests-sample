import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';

interface Row {
  title: string;
  project: string;
  prio: string;
  req: string;
  outcome: ReturnType<TestCase['outcome']>;
  ms: number;
  error?: string;
  drift: string[];
}

/** Writes reports/summary.md (also appended to the GitHub job summary): results by priority, failures, locator drift. */
export default class SummaryReporter implements Reporter {
  private rows = new Map<string, Row>();

  onTestEnd(test: TestCase, result: TestResult): void {
    const err = result.error?.message?.replace(/\u001b\[[0-9;]*m/g, '').split('\n')[0];
    this.rows.set(test.id, {
      title: test.title,
      project: test.parent.project()?.name ?? '-',
      prio: test.tags.find((t) => /^@p\d$/.test(t))?.slice(1) ?? 'n/a',
      req: test.annotations.find((a) => a.type === 'req')?.description ?? '-',
      outcome: test.outcome(),
      ms: result.duration,
      error: err,
      drift: test.annotations.filter((a) => a.type === 'locator-drift').map((a) => a.description ?? ''),
    });
  }

  onEnd(result: FullResult): void {
    const rows = [...this.rows.values()];
    const prios = ['p0', 'p1', 'p2', 'n/a'];
    const lines: string[] = [`## SoulTicket QA: ${result.status.toUpperCase()}`, ''];

    lines.push('| Priority | Passed | Flaky | Failed | Skipped |', '|---|---:|---:|---:|---:|');
    for (const p of prios) {
      const set = rows.filter((r) => r.prio === p);
      if (!set.length) continue;
      const n = (o: Row['outcome']) => set.filter((r) => r.outcome === o).length;
      lines.push(`| ${p} | ${n('expected')} | ${n('flaky')} | ${n('unexpected')} | ${n('skipped')} |`);
    }

    const failed = rows.filter((r) => r.outcome === 'unexpected');
    if (failed.length) {
      lines.push('', '### Failures', '', '| Req | Project | Test | Error |', '|---|---|---|---|');
      for (const r of failed) lines.push(`| ${r.req} | ${r.project} | ${r.title} | ${(r.error ?? '').replace(/\|/g, '\\|')} |`);
    }

    const drift = rows.filter((r) => r.drift.length);
    if (drift.length) {
      lines.push('', '### Locator drift (tests passed via fallback locators; update the page objects)', '');
      for (const r of drift) for (const d of r.drift) lines.push(`- **${r.req}** ${d}`);
    }

    const md = lines.join('\n') + '\n';
    mkdirSync('reports', { recursive: true });
    writeFileSync('reports/summary.md', md);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  }
}
