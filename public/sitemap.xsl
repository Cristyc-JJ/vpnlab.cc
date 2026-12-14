<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <title>站点地图 (Sitemap)｜网梯实验室 vpnlab.cc</title>
        <style>
          body { font-family: "Noto Sans SC", system-ui, sans-serif; background: #f6f6f7; color: #1f2328; margin: 0; padding: 32px 16px; }
          .wrap { max-width: 960px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px; }
          h1 { margin: 0 0 8px; font-size: 1.4rem; }
          p { margin: 0 0 20px; color: #4b5563; font-size: 0.92rem; }
          table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
          th, td { padding: 9px 12px; border: 1px solid #e5e7eb; text-align: left; }
          th { background: #f9fafb; font-weight: 700; }
          a { color: #2563eb; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>网梯实验室 (vpnlab.cc) — XML 站点地图</h1>
          <p>共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个规范索引页面（已排除搜索页与 404）。</p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>页面 URL</th>
                <th>最后更新</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><xsl:value-of select="position()"/></td>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td><xsl:value-of select="sitemap:lastmod"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
