/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://aravindprasadyoga.com",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: "monthly",
  priority: 0.7,
  additionalPaths: async () => [
    { loc: "/", changefreq: "weekly", priority: 1.0 },
    { loc: "/about", changefreq: "monthly", priority: 0.8 },
    { loc: "/philosophy", changefreq: "monthly", priority: 0.8 },
    { loc: "/work-with-me", changefreq: "monthly", priority: 0.9 },
    { loc: "/press", changefreq: "monthly", priority: 0.7 },
    { loc: "/contact", changefreq: "yearly", priority: 0.6 },
  ],
};
