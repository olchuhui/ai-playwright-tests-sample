/**
 * Every test carries a requirement id and a risk priority:
 *   p0 = revenue / trust critical (smoke set)
 *   p1 = important functionality
 *   p2 = nice-to-have / cosmetic
 * The id links the spec back to docs/stories/*.md (see scripts/traceability.ts).
 */
export type Priority = 'p0' | 'p1' | 'p2';

export interface MetaOptions {
  /** Tolerate browser console / network noise (e.g. known third-party failure). */
  allowIssues?: boolean;
}

export function meta(id: string, priority: Priority, opts: MetaOptions = {}) {
  const annotation: { type: string; description?: string }[] = [{ type: 'req', description: id }];
  if (opts.allowIssues) annotation.push({ type: 'allow-issues', description: 'tolerated by design' });
  return { tag: [`@${priority}`], annotation };
}
