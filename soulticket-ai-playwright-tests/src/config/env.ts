import 'dotenv/config';

const baseUrl = (process.env.BASE_URL ?? 'url').replace(/\/+$/, '');

export const env = {
  baseUrl,
  host: new URL(baseUrl).host,
  ci: !!process.env.CI,
  strictGuards: (process.env.STRICT_GUARDS ?? 'true') !== 'false',
};
