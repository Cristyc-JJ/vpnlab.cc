---
title: "sing-box 使用教程：新一代通用代理内核、VLESS 与 Hysteria2 配置指南"
seoTitle: "sing-box 使用教程：全平台安装、VLESS Reality/Hysteria2 配置与客户端选择｜网梯实验室"
description: "全面介绍新一代通用代理平台 sing-box 的核心优势，对比其与 Mihomo 的差异，并讲解 Windows、macOS、iOS 与 Android 端如何导入 sing-box 订阅与配置 VLESS/Hysteria2。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "all"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "sing-box 教程"
  - "sing-box 配置"
  - "VLESS Reality"
  - "Hysteria2 客户端"
featured: false
isHowTo: true
faqs:
  - q: "sing-box 和 Mihomo（Clash Meta）有什么区别？"
    a: "sing-box 采用 JSON 配置格式，架构更轻量、内存占用极低且自带官方全平台图形客户端（SFI/SFA/SFM）；Mihomo 采用 YAML 格式，生态成熟且规则覆写工具丰富。"
  - q: "机场没有提供 sing-box 专用订阅怎么办？"
    a: "可以在机场面板查找是否支持 sing-box JSON 订阅（如边缘节点等新锐机场已原生提供），或者使用 v2rayN、NekoBox 等支持自动将 Clash/通用链接转换为 sing-box 内核配置的客户端。"
  - q: "sing-box 1.11+ 版本旧配置报错怎么办？"
    a: "sing-box 在新版本中废弃了部分旧版 DNS 与 Inbound 写法（如域名策略与 sniff 移至路由动作）。请确保客户端与订阅转换模板均更新至对应版本语法。"
---

sing-box 被称为“新一代通用代理平台”，由知名开源作者开发，采用 Go 语言编写。它从零设计了统一的 JSON 配置架构，原生支持几乎所有现代代理协议（尤其是 **VLESS Reality** 与 **Hysteria2**），同时凭借极低的内存占用在路由器、移动端与桌面端迅速普及。

## 一、sing-box 与 Mihomo 核心对比

如果你在纠结选择哪套内核生态，可以参考下表：

| 对比维度 | sing-box | Mihomo (Clash.Meta) |
| :--- | :--- | :--- |
| 配置文件格式 | 严格 JSON | YAML |
| 内存占用 | 极低（适合软路由与移动端） | 较低（规则集多时略高于 sing-box） |
| 官方图形客户端 | 有（iOS `SFI`、Android `SFA`、macOS `SFM`） | 无官方 UI，由社区客户端（Clash Verge Rev 等）封装 |
| 协议支持 | VLESS/Reality、Hysteria2、TUIC、WireGuard、ShadowTLS 等 | 同样全面支持主流现代协议 |
| 规则集格式 | `.srs` 二进制规则集 | `.mrs` 二进制规则集 / classical |

## 二、各平台客户端选择与安装

sing-box 既可以直接使用官方图形端，也可以作为内核嵌入第三方客户端：

- **iOS / macOS（Apple Silicon）**：在 App Store 搜索官方应用 **sing-box**（简称 SFI / SFM），完全免费且无广告，支持 iCloud 同步。
- **Android**：在 GitHub Releases 或 Google Play 下载 **sing-box for Android (SFA)**，或使用集成 sing-box 内核的 **NekoBox for Android**。
- **Windows**：官方无独立 Windows GUI，推荐直接使用 **v2rayN**（可切换内核为 `sing-box`）或 **GUI.for.SingBox**。

## 三、导入机场订阅与运行步骤

### 3.1 导入官方格式（`.json`）订阅

1. 登录支持 sing-box 原生订阅的机场面板（例如提供多协议兼容的 [边缘节点](/brands/edgenova/)），复制 **sing-box 订阅链接**。
2. 打开 sing-box 客户端（以 iOS SFI / Android SFA 为例），进入 **Profiles（配置）→ New Profile**。
3. **Type** 选择 **Remote（远程）**，填入名称与订阅 URL，设置自动更新间隔（如 `12 Hours`）后点击 **Create**。
4. 回到 **Dashboard（仪表盘）**，点击 **Enable** 启用代理并授予系统 VPN 权限。

### 3.2 关键协议配置要点（VLESS & Hysteria2）

如果你是自建节点或需要核对 JSON 参数，重点关注以下两项：

- **VLESS + Reality**：确认 `tls.enabled` 为 `true`、`tls.reality.enabled` 为 `true`，且 `public_key` 与 `short_id` 与服务端完全一致，否则握手直接超时。
- **Hysteria2**：基于 QUIC (UDP)，配置中无需手动写死拥塞控制参数，但需注意部分运营商对高并发 UDP 限速；若出现断流可开启 `obfs`（如 `salamander`）或切换回 TCP 类的 VLESS Reality。

## 四、核心路由与规则集（`.srs`）说明

从 sing-box 1.8+ 开始，官方彻底移除了内置 GeoIP/GeoSite 大文件，全面转向体积更小的 **Rule Set（`.srs`）** 远程/本地规则集，并在 1.11+ 中引入了 `route.rules` 的 `action: sniff` 与 `action: hijack-dns` 路由动作，使整个配置逻辑更加清晰。

关于规则分流与 DNS 防泄漏的底层原理，可结合 [网络知识库](/knowledge/) 中的协议与分流专题一起阅读。

## 五、常见报错与排查

- **导入后报错 `unknown field` 或 `deprecated`**：通常是机场下发的模板语法版本低于你当前安装的 sing-box 客户端版本。更新机场订阅或联系客服切换对应内核版本的模板；若在 Windows 使用 v2rayN，可尝试更新 v2rayN 至最新版。
- **Android / iOS 开启后无法访问任何网页**：检查手机系统时间是否准确（TLS/Reality 对时间误差容忍度极低，建议开启网络自动校时）；同时检查配置文件 `dns` 中是否包含可用的国内直连 DNS。
- **Hysteria2 测速很快但看视频卡顿**：UDP QoS 限流所致，尝试在节点列表中切换为同线路的 TCP/Trojan/VLESS 节点。
- 更多客户端使用指南可前往 [客户端教程中心](/tutorials/) 查看。

## 六、常见问题（FAQ）

### sing-box 和 Mihomo（Clash Meta）有什么区别？
sing-box 采用 JSON 配置格式，架构更轻量、内存占用极低且自带官方全平台图形客户端（SFI/SFA/SFM）；Mihomo 采用 YAML 格式，生态成熟且规则覆写工具丰富。

### 机场没有提供 sing-box 专用订阅怎么办？
可以在机场面板查找是否支持 sing-box JSON 订阅（如边缘节点等新锐机场已原生提供），或者使用 v2rayN、NekoBox 等支持自动将 Clash/通用链接转换为 sing-box 内核配置的客户端。

### sing-box 1.11+ 版本旧配置报错怎么办？
sing-box 在新版本中废弃了部分旧版 DNS 与 Inbound 写法（如域名策略与 sniff 移至路由动作）。请确保客户端与订阅转换模板均更新至对应版本语法。
