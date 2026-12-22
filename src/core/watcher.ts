import { Page } from '@playwright/test';
import { env } from '../config/env';

export interface Issue {
  kind: 'pageerror' | 'console' | 'http';
  detail: string;
}

const OWN_HOSTS = new Set([env.host, 'cdn.online-ticket.de']);
const THIRD_PARTY = /google|gstatic|facebook|optimizely|spotify|openstreetmap|doubleclick/i;
const CHECKED_TYPES = new Set(['document', 'xhr', 'fetch', 'script', 'stylesheet']);

/** Collects uncaught exceptions, console errors and failed first-party requests. */
export function watchPage(page: Page): { issues: Issue[] } {
  const issues: Issue[] = [];

  page.on('pageerror', (err) => issues.push({ kind: 'pageerror', detail: err.message }));

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (/Failed to load resource/i.test(text)) return; // covered by the response listener
    if (THIRD_PARTY.test(msg.location().url ?? '')) return;
    issues.push({ kind: 'console', detail: text });
  });

  page.on('response', (res) => {
    if (res.status() < 400) return;
    if (!CHECKED_TYPES.has(res.request().resourceType())) return;
    const host = new URL(res.url()).host;
    if (OWN_HOSTS.has(host)) issues.push({ kind: 'http', detail: `${res.status()} ${res.url()}` });
  });

  return { issues };
}
