export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/auth/", "/booking/"] },
    sitemap: "https://moonstarhotel.com/sitemap.xml",
  };
}
