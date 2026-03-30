export default function sitemap() {
  const baseUrl = "https://versodesignstudio.in";
  const pages = [
    { url: "/", priority: 1.0, changeFrequency: "monthly" },
    { url: "/about", priority: 0.8, changeFrequency: "monthly" },
    { url: "/services", priority: 0.9, changeFrequency: "monthly" },
    { url: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
    { url: "/process", priority: 0.7, changeFrequency: "monthly" },
    { url: "/before-after", priority: 0.8, changeFrequency: "monthly" },
    { url: "/contact", priority: 0.8, changeFrequency: "monthly" },
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
