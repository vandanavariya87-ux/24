/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.APP_URL || 'https://omshreesalescorporation.in',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  exclude: ['/server-sitemap.xml'], // if any
  robotsTxtOptions: {
    additionalSitemaps: [
      // `${process.env.APP_URL}/server-sitemap.xml`,
    ],
  },
}
