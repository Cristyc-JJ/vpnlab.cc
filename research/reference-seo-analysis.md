# 参考网站 SEO 与搜索意图分析报告（Phase 00）

## 1. 爬虫与技术 SEO 对比
| 站点 | robots.txt | Sitemap 规模 | Schema / JSON-LD | 技术短板 |
| :--- | :--- | :--- | :--- | :--- |
| `ermao.net` | 显式放行 Googlebot / Bingbot / OAI-SearchBot | 400 URL（中文 205） | `WebPage`, `WebSite`, `Person`, `BreadcrumbList`, `BlogPosting`, `FAQPage` | 首页、分类、标签、归档页缺少 `<h1>`；部分教程 URL 为随机 8 位字符 |
| `fanqiangjichang.cc` | 放行全站，屏蔽模板预览与 404 | 49 URL | 标准静态页面 Meta 与结构化数据 | 首页内容较长，交互筛选相对有限 |
| `jichangssr.vip` | 放行全站，屏蔽 404 | ~105 URL | 标准门户 Meta 与结构化数据 | 部分套餐数据注明待官方二次核验 |

## 2. vpnlab.cc 关键词分层映射策略
为避免关键词集中在首页造成内部竞争（Cannibalization），`vpnlab.cc` 采用严格的页面意图隔离：
- **首页 `/`**：承接品牌词「网梯实验室」及核心总词「2026-2027机场推荐与梯子指南」，作为全站分发枢纽。
- **商业枢纽页**：
  - `/airport/`：承接「2026机场推荐」「2027机场推荐」「机场哪个好」。
  - `/ranking/`：承接「机场排行榜」「大流量机场」及多维度客观排序。
  - `/price/`：承接「机场套餐价格」「月付机场」「年付机场」「一次性流量包」。
  - `/cheap-airport/`、`/stable-airport/`、`/dedicated-line/`：承接高意向细分场景词。
  - `/tizi/` & `/vpn/` & `/vpn-vs-airport/`：独立承接「梯子推荐」「VPN推荐」「VPN与机场区别」词簇。
- **品牌词簇 `/brands/<slug>/` + `/reviews/<slug>/`**：12 家品牌各设「品牌档案页」与「独立深度评测文章」，分别承接品牌参数查询与长尾评测搜索。
- **教程与知识库 `/tutorials/*` & `/knowledge/*`**：承接客户端软件词（Clash Verge Rev、Mihomo、Shadowrocket、Stash、sing-box、v2rayN、v2rayNG、FlClash）及技术排错词（IPLC/IEPL、BGP、流量倍率、TUN模式、订阅失败）。
