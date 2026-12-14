# ermao.net → vpnlab.cc 功能与内容映射表

| ermao.net 页面/功能 | vpnlab.cc 对应页面 | 重建策略与原创升级 |
| :--- | :--- | :--- |
| `/` 首页 + 置顶文章 + 侧边栏 | `/` (`src/pages/index.astro`) | 12 屏结构 + 首页重点推荐文章 + 风险提醒 + 响应式侧边栏 + 边缘节点唯一主推 |
| `/airport/` 机场快速筛选 | `/airport/` (`src/pages/airport.astro`) | 交互式快速筛选表（价格/线路/流量/使用需求/通用订阅/Logo/注册入口） |
| `/posts/vpn/` 支柱对比 | `/ranking/` + `/price/` + `/articles/2026-2027-airport-guide/` | 拆分为独立排行榜（5维度）、价格中心（每GB+横向对比）与 9,000+ 字支柱长文 |
| `/blog/<brand>/` 单品牌评测 | `/brands/<slug>/` + `/reviews/<slug>/` | 12 家独立档案（含优势限制/FAQ）+ 12 篇独立评测文章 |
| `/scamvpn/` 风险预警 | `/risk-warning/` (`src/pages/risk-warning.astro`) | 结构化风险观察日志（官网/订阅/中断/公告/证据来源/更新日期） |
| `/review-methodology/` 评测方法 | `/methodology/` (`src/pages/methodology.astro`) | 13 项测试维度 + 4 级证据标准（官方宣传/资料整理/单次体验/独立实测） |
| `/connection-help/` 连接排错 | `/connection-help/` (`src/pages/connection-help.astro`) | 客户端 × 故障现象交互式排查器 |
| `/article/fanqiang-tools/` 工具汇总 | `/tools/` (`src/pages/tools.astro`) | 客户端 + 站内工具（对比/计算器/排错）+ 知识导航 |
| `/article/jichang-subscription-guide/` | `/subscription-guide/` (`src/pages/subscription-guide.astro`) | 独立订阅指南中心页 + 客户端导入矩阵 |
| `/blog/categories/` & `/archives/` | `/categories/` & `/archives/` | 按 4 大内容分类与时间归档聚合全部 40 篇文章 |
