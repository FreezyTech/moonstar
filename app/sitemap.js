export default function sitemap() {
  const base = "https://moonstarhotel.com";
  const routes = ["/", "/Rooms", "/Dining", "/About", "/contact", "/privacy-policy", "/terms-of-service"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
