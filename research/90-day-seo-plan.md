# vpnlab.cc 90天 SEO 增长与运营维护计划

## 1. Google 与 Bing 提交准备清单（待正式上线后人工执行）
> 注：本轮仅完成本地建设与验收，尚未部署线上，故尚未向 Google / Bing 提交 Sitemap 或产生实际收录数据。

- **Google Search Console 准备**：
  - 站点地图：`https://vpnlab.cc/sitemap-index.xml`
  - 重点监控：10 篇万字支柱页、12 家品牌档案页 `/brands/<slug>/`、12 篇独立评测页 `/reviews/<slug>/` 的索引覆盖率与 Core Web Vitals（LCP / CLS / INP）。
- **Bing Webmaster Tools 准备**：
  - 站点地图：`https://vpnlab.cc/sitemap-index.xml`
  - 后续可接入 IndexNow 协议，在价格变更或新评测发布后主动推送更新 URL。

## 2. 90 天分阶段运营计划
- **第 1–15 天（基础索引与支柱稳固）**：上线后完成 GSC / Bing 验证与 Sitemap 提交；检查 10 篇万字支柱文章的标题、Canonical 与 JSON-LD 抓取状态。
- **第 16–30 天（品牌数据库与价格中心监控）**：首次月度复核 12 家机场品牌的套餐价格、优惠码与官网入口可用性，同步更新 `src/data/brands.ts` 与 `/updates/` 日志。
- **第 31–45 天（场景与价格长尾扩展）**：观察「月付机场」「每 GB 成本」「IPLC/IEPL 专线」等场景页的曝光词与点击率，针对低 CTR 页面微调 Title 与 Meta Description。
- **第 46–60 天（客户端教程与知识库维护）**：跟踪 Clash Verge Rev、Mihomo、Shadowrocket、sing-box 版本更新，保持安装与导入截图/步骤不过时。
- **第 61–75 天（故障排查与内链深化）**：根据用户搜索词补充高频报错排查节点，检查全站内链死链与孤岛页面。
- **第 76–90 天（数据复盘与 L4 实测规划）**：结合 Google 与 Bing 实际搜索表现，优化高潜页面转化路径；如具备条件，启动多宽带运营商连续采样并升级部分品牌的 L4 独立实测记录。
