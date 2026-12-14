---
title: "Stash 订阅教程：iOS 与 macOS 原生 Clash 兼容、覆写配置与流量面板"
seoTitle: "Stash 使用教程：iOS/macOS 原生 Clash 客户端订阅导入、覆写与抓包面板｜网梯实验室"
description: "Stash 是苹果生态下高度兼容 Clash/Mihomo 语法的原生客户端。本文详解 Stash 的订阅导入、iCloud 同步、覆写（Override）配置与实时流量监控面板用法。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "ios"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "Stash 教程"
  - "Stash 订阅导入"
  - "iOS Clash 客户端"
  - "Stash 覆写"
featured: false
isHowTo: true
faqs:
  - q: "Stash 和 Shadowrocket 该怎么选？"
    a: "如果你习惯 Clash 生态的 YAML 规则、需要多设备 iCloud 同步、或者看重精细的实时流量图表与脚本覆写，选 Stash；如果追求轻量便宜且只用简单订阅，Shadowrocket 性价比更高。"
  - q: "Stash 支持机场的 Clash Meta（Mihomo）订阅吗？"
    a: "支持。Stash 持续跟进 Clash/Mihomo 生态，原生支持 VLESS Reality、Hysteria2、TUIC 等新协议以及标准 Clash YAML 订阅格式。"
  - q: "在 iPhone 买了 Stash，Mac 上能直接用吗？"
    a: "不能。Stash 的 iOS/iPadOS 版与 macOS 版在 App Store 中属于独立购买的应用，但两者可以通过 iCloud 自动同步配置文件与覆写脚本。"
---

Stash 是一款专为 iOS、iPadOS、macOS 乃至 tvOS 打造的现代化网络调试与代理工具。它最大的优势在于**原生兼容 Clash / Mihomo YAML 配置语法**，并提供极佳的苹果原生 UI、iCloud 多端同步以及可视化的实时流量面板，非常适合希望在苹果全家桶上统一使用同一套 Clash 规则的用户。

## 一、Stash 与 Shadowrocket 核心差异对比

在决定入手前，可以通过下表快速判断 Stash 是否符合你的需求：

| 对比维度 | Stash | Shadowrocket（小火箭） |
| :--- | :--- | :--- |
| 配置格式 | 原生 Clash / Mihomo YAML（支持 `proxy-groups`、`rule-providers`） | 自研 `.conf` 格式，兼容转换 Clash 订阅 |
| 多端同步 | 支持 iCloud 自动同步配置与覆写 | 需手动备份或通过文件导入导出 |
| 流量与请求面板 | 图形化实时速率、策略组命中统计、MITM 调试 | 基础列表日志，界面偏传统 |
| 协议支持 | SS/VMess/VLESS/Trojan/Hysteria2/TUIC | 协议覆盖极全，更新极快 |
| 价格定位 | 偏高（iOS 与 macOS 分开买断） | 较低（约 $2.99） |

## 二、导入 Clash 机场订阅

1. 在外区 App Store 下载并安装 **Stash**。
2. 登录机场控制面板（如原生提供 Clash/Mihomo 订阅的 [边缘节点](/brands/edgenova/)），复制 **Clash 订阅链接**。
3. 打开 Stash，进入 **设置（Settings）→ 配置文件（Config）→ 从 URL 下载（Download from URL）**。
4. 粘贴订阅链接，点击右上角 **下载**。
5. 返回首页，确认当前激活的配置文件为刚导入的订阅，并将顶部的出站模式设为 **规则（Rule）**。

> 小技巧：在机场网页端点击「一键导入 Clash」时，如果设备上同时装有 Stash，iOS 通常会自动唤起 Stash 并将链接填入下载框。

## 三、使用覆写（Override）自定义规则与 DNS

使用第三方机场订阅时，每次机场更新订阅都会覆盖你手动修改的 YAML 文件。Stash 提供了强大的 **覆写（Override）** 功能，可以在不改动原订阅的前提下叠加你的个性化配置：

1. 进入 Stash **设置 → 覆写（Override）**，点击右上角 **+** 新建空白覆写或从 URL 导入社区覆写。
2. 常见实用覆写场景：
   - **追加个人规则**：把公司内网域名或特定 AI 服务域名强行指定到特定策略组。
   - **优化 DNS 设置**：强制开启 `fake-ip` 或补充国内 DoH 服务器，降低解析延迟。
   - **开启 MITM / 广告过滤**：加载去广告规则集，结合 Stash 的 HTTPS 解密能力净化 App 开屏广告。
3. 编辑完成后，回到首页开启该覆写开关即可实时生效。

## 四、利用流量面板与请求监控排查问题

Stash 的 **请求（Requests）** 与 **统计（Stats）** 面板是排查分流问题的利器：

- **实时连接监控**：点击首页的「最近请求」，可以看到当前每个 App 正在访问的域名、命中的具体规则（如 `GEOIP,CN` 或 `MATCH`）以及最终走的节点。
- **识别误分流**：如果你发现某个国内 App 加载很慢，在请求面板里筛选该 App 的域名，若发现它走了 `Proxy` 而非 `DIRECT`，只需一条覆写规则将其加入 `DIRECT` 即可。
- **策略组延迟与流量统计**：在 **策略组（Proxies）** 页面可一键并发测速，并直观查看每个节点已消耗的上传/下载流量。

## 五、常见报错与排查

- **下载订阅时提示 `YAML parse error`**：机场订阅可能包含了 Stash 暂未支持的冷门字段，或订阅链接本身返回了网页 HTML（常见于链接过期或被墙）。先在 Safari 打开链接确认能下载出纯文本 YAML。
- **开启后 iCloud 同步或 Apple 服务变慢**：检查配置中是否把 `apple.com` 或 `icloud.com` 误分流到了海外节点，建议在规则中保留 Apple CDN 直连（更多分流思路见 [网络知识库](/knowledge/)）。
- **macOS 版开启后终端无法走代理**：Stash macOS 版默认只接管「系统代理」，若要让 Terminal、`git`、`brew` 走代理，请在菜单栏开启 **增强模式（Enhanced Mode / TUN）**。
- 想了解 iPhone 上还有哪些订阅导入技巧，可查看 [全平台客户端教程中心](/tutorials/)。

## 六、常见问题（FAQ）

### Stash 和 Shadowrocket 该怎么选？
如果你习惯 Clash 生态的 YAML 规则、需要多设备 iCloud 同步、或者看重精细的实时流量图表与脚本覆写，选 Stash；如果追求轻量便宜且只用简单订阅，Shadowrocket 性价比更高。

### Stash 支持机场的 Clash Meta（Mihomo）订阅吗？
支持。Stash 持续跟进 Clash/Mihomo 生态，原生支持 VLESS Reality、Hysteria2、TUIC 等新协议以及标准 Clash YAML 订阅格式。

### 在 iPhone 买了 Stash，Mac 上能直接用吗？
不能。Stash 的 iOS/iPadOS 版与 macOS 版在 App Store 中属于独立购买的应用，但两者可以通过 iCloud 自动同步配置文件与覆写脚本。
