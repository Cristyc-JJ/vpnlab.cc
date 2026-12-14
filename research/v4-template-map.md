# V4.0 全站模板对照表（ermao.net → vpnlab.cc）

| 页面类型 | ermao.net 参考结构 | vpnlab.cc 重建模板与尺寸 |
| :--- | :--- | :--- |
| **全局 Header** | 64px 白底贴顶、左侧 Logo + 搜索按钮(`Ctrl K`)、右侧下拉导航、移动端汉堡折叠 | `src/components/Header.astro`（64px、`#ffffff`、下拉菜单、`/search/` 触发、移动端抽屉） |
| **首页 `/`** | 1104px 双栏（810px 文章流 + 24px + 270px 侧栏）、TOP 置顶徽章、元信息流、分页、右侧名片+热榜 | `src/pages/index.astro` + `src/components/BlogSidebar.astro`（移除大型 Hero 与六宫格） |
| **文章详情 `/articles/<slug>/`** | 1104px（784px 正文 + 32px + 256px 粘性目录）、面包屑、H1、字数/时长/标签/日期、滚动高亮、上下篇 | `src/pages/articles/[slug].astro` + `src/components/DocTocAside.astro`（含移动端折叠目录条） |
| **品牌详情 `/brands/<slug>/` & `/reviews/<slug>/`** | 独立评测双栏文档结构、参数表、优势限制、FAQ、延伸阅读、注册入口 | `src/pages/brands/[slug].astro` + `src/pages/reviews/[slug].astro` |
| **机场推荐 / 排行 / 价格** | 784px + 256px 文档容器、紧凑 1px 网格斑马纹表格、筛选器 | `src/pages/airport.astro`、`ranking.astro`、`price.astro` |
| **分类 / 标签 / 归档** | 1104px（810px 紧凑树/清单 + 270px 侧栏） | `src/pages/categories.astro`、`tags.astro`、`archives.astro` |
| **全局 Footer** | 简洁三栏页脚 + 底部七项合规导航（无虚构联系方式） | `src/components/Footer.astro` |
