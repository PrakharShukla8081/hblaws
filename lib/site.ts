// Public URL of the website. Set NEXT_PUBLIC_SITE_URL in the hosting dashboard if it changes.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.hblaws.com').replace(
  /\/$/,
  ''
);

export const siteName = 'H&B Legal and Consultant';


// Search engines are blocked until this is set to "true" in the hosting dashboard.
// Turn it on only when the site goes live on its real domain.
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

export const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
export const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;