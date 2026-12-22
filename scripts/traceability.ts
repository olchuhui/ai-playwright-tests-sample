/**
 * Requirement traceability gate.
 *  - every acceptance criterion in docs/stories/*.md must be covered by a spec (unless marked [manual])
 *  - every meta('ID', 'pX') in tests/ must exist in a story, with the same priority
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]));

interface Criterion { prio: string; manual: boolean; text: string }
const criteria = new Map<string, Criterion>();
for (const file of walk('docs/stories').filter((f) => f.endsWith('.md'))) {
  for (const m of readFileSync(file, 'utf8').matchAll(/^\s*-\s+\*\*([A-Z]+-\d+)\*\*\s+\[(p[0-2])\](\s*\[manual\])?\s*(.*)$/gm)) {
    criteria.set(m[1]!, { prio: m[2]!, manual: !!m[3], text: m[4]! });
  }
}

const specs = new Map<string, { prio: string; files: Set<string> }>();
for (const file of walk('tests').filter((f) => f.endsWith('.spec.ts'))) {
  for (const m of readFileSync(file, 'utf8').matchAll(/meta\(\s*'([A-Z]+-\d+)'\s*,\s*'(p[0-2])'/g)) {
    const entry = specs.get(m[1]!) ?? { prio: m[2]!, files: new Set<string>() };
    entry.files.add(file);
    specs.set(m[1]!, entry);
  }
}

const problems: string[] = [];
console.log('ID        Prio  Status     Spec file(s)');
for (const [id, c] of criteria) {
  const s = specs.get(id);
  const status = s ? 'automated' : c.manual ? 'manual' : 'MISSING';
  if (status === 'MISSING') problems.push(`${id} has no automated spec`);
  if (s && s.prio !== c.prio) problems.push(`${id} priority mismatch: story ${c.prio} vs spec ${s.prio}`);
  console.log(`${id.padEnd(9)} ${c.prio.padEnd(5)} ${status.padEnd(10)} ${s ? [...s.files].join(', ') : '-'}`);
}
for (const id of specs.keys()) if (!criteria.has(id)) problems.push(`${id} is in tests but not in any story`);

if (problems.length) {
  console.error('\nTraceability problems:\n - ' + problems.join('\n - '));
  process.exit(1);
}
console.log(`\nOK: ${criteria.size} criteria, ${specs.size} requirement ids covered.`);
