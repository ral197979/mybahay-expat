export const env = {
  coreApiUrl: process.env.MYBAHAY_CORE_API_URL ?? 'http://localhost:3001',
  publicCoreApiUrl: process.env.NEXT_PUBLIC_MYBAHAY_CORE_API_URL ?? 'http://localhost:3001',
  publicApiKey: process.env.MYBAHAY_CORE_PUBLIC_API_KEY ?? '',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://expat.mybahay.ph',
};
