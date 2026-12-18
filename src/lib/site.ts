// The public site's address. Set NEXT_PUBLIC_SITE_URL to the main domain at deployment,
// e.g. https://irpo.org. Link previews and the sitemap use it.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
