import { Locator, test } from '@playwright/test';

/**
 * Locator fallback chain. Returns the first candidate that becomes visible.
 * If it is not the preferred (index 0) candidate, a `locator-drift` annotation is
 * recorded so the markup change shows up in the run summary instead of failing silently.
 */
export async function firstVisible(label: string, candidates: Locator[], timeoutMs = 6_000): Promise<Locator> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i]!.first();
      if (await candidate.isVisible().catch(() => false)) {
        if (i > 0) noteDrift(label, i);
        return candidate;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error(`No candidate locator became visible for "${label}" (${candidates.length} tried)`);
}

function noteDrift(label: string, index: number): void {
  try {
    test.info().annotations.push({ type: 'locator-drift', description: `${label}: fell back to candidate #${index}` });
  } catch {
    /* called outside a test */
  }
}
