---
title: "FlClash 使用教程：基于 Mihomo 内核的跨平台开源代理客户端配置"
seoTitle: "FlClash 使用教程：Windows/macOS/Android 全平台安装、订阅导入与 WebDAV 同步｜网梯实验室"
description: "FlClash 是一款基于 Flutter 与 Mihomo（Clash.Meta）内核的跨平台开源客户端。本文讲解其多平台安装、订阅导入、TUN 模式及 WebDAV 跨设备同步。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "all"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "FlClash 教程"
  - "FlClash 下载"
  - "Mihomo 跨平台客户端"
  - "Flutter 代理软件"
featured: false
isHowTo: true
faqs:
  - q: "FlClash 和 Clash Verge Rev 有什么区别？"
    a: "两者底层都使用 Mihomo 内核，但 Clash Verge Rev 基于 Tauri+Rust（专注桌面端），而 FlClash 基于 Flutter（原生横跨 Windows、macOS、Linux 与 Android，界面统一且支持 WebDAV 同步）。"
  - q: "FlClash 在 Android 上耗电吗？"
    a: "FlClash 采用 Flutter 渲染 UI 搭配原生 Go 编译的 Mihomo 内核，日常后台运行时 UI 休眠，整体功耗与 Clash Meta for Android 处于同一水平。"
  - q: "FlClash 支持机场的一键导入吗？"
    a: "支持。FlClash 已注册 clash:// URL Scheme，在浏览器点击支持 Clash 一键导入的机场按钮即可直接唤起 FlClash 拉取配置。"
---

FlClash 是一款近年来备受关注的开源多端代理客户端，基于 **Flutter** 框架与 **Mihomo（原 Clash.Meta）** 内核打造，一套操作逻辑无缝覆盖 **Windows、macOS、Linux 与 Android** 四大平台。如果你希望电脑和安卓手机使用完全一致的界面、规则与同步体验，FlClash 是极佳的选择。

## 一、核心特性与适用场景

相比传统各平台割裂的客户端生态，FlClash 带来了几个非常实用的亮点：

| 特性维度 | FlClash 表现 | 实用价值 |
| :--- | :--- | :--- |
| 跨平台一致性 | Windows / macOS / Linux / Android 统一 UI | 换设备无需重新学习操作逻辑 |
| 内核能力 | 内置最新 Mihomo 内核 | 原生支持 VLESS Reality、Hysteria2、TUIC 与 `.mrs` 规则集 |
| 同步能力 | 内置 **WebDAV** 配置备份与恢复 | 电脑改好的覆写与配置，手机一键同步 |
| 界面设计 | Material You 风格、自适应暗色模式 | 桌面窄屏/宽屏自适应，移动端单手友好 |

## 二、下载与安装

从 FlClash 的 GitHub Releases 页面按设备类型选择安装包：

- **Windows**：下载 `FlClash-x.x.x-windows-amd64-setup.exe`（安装版）或 `.zip` 便携版。
- **macOS**：Apple Silicon 芯片（M1–M4）下载 `macos-arm64.dmg`，Intel 芯片下载 `macos-amd64.dmg`。
- **Android**：绝大多数手机下载 `android-arm64-v8a.apk`。

## 三、导入机场订阅与开启代理

1. 登录你的机场控制台（如支持 Clash/Mihomo 原生订阅的 [边缘节点](/brands/edgenova/)），复制 **Clash 订阅链接**。
2. 打开 FlClash，点击左侧（或底部）导航栏的 **配置（Profiles）**。
3. 点击右下角 **+** 号 → 选择 **通过 URL 添加**。
4. 粘贴订阅链接并确认，FlClash 会自动下载并校验 YAML 配置。
5. 切换到 **仪表盘（Dashboard）** 或 **代理（Proxies）** 页面：
   - 确认运行模式为 **规则（Rule）**。
   - 在策略组中测速并选择延迟最低的节点。
   - 打开首页底部的 **启动开关** 即可开始代理。

## 四、桌面端 TUN 模式与移动端分应用代理

### 4.1 Windows / macOS 开启虚拟网卡（TUN）

1. 进入 **设置 → 网络 / TUN 设置**。
2. 打开 **TUN 模式** 开关。Windows 端首次开启会提示 UAC 提权以安装或启动核心服务，macOS 端需输入系统管理员密码授权。
3. 若仅浏览网页，保持默认的 **系统代理（System Proxy）** 即可；需要终端、游戏走代理时再开启 TUN。

### 4.2 Android 端分应用代理

1. 进入 **设置 → 访问控制（Access Control）**。
2. 开启访问控制并选择 **黑名单模式（排除选中的应用）**。
3. 勾选无需走代理的国产软件（如微信、支付宝、本地银行 App），可显著提升日常体验。

### 4.3 配置 WebDAV 跨设备同步

在 **设置 → 备份与恢复** 中填入坚果云等支持 WebDAV 的网盘地址、账号与应用密码，即可在电脑与手机之间一键同步订阅列表与个性化覆写规则。

## 五、常见报错与排查

- **导入订阅报错或节点为空**：确认机场下发的是标准 Clash/Mihomo YAML 订阅，而非 V2Ray Base64 订阅；若机场对 User-Agent 有要求，可在配置编辑页调整请求头。
- **macOS 提示“无法打开，因为无法验证开发者”**：在终端执行 `xattr -cr /Applications/FlClash.app` 清除隔离属性后重新打开。
- **Android 后台锁屏后断网**：请关闭系统的电池优化并锁定后台卡片（详细步骤见 [Android 机场订阅导入指南](/articles/android-airport-import/)）。
- 想了解更多 Mihomo 规则集与 DNS 原理，请查看 [网络知识库](/knowledge/) 或返回 [客户端教程中心](/tutorials/)。

## 六、常见问题（FAQ）

### FlClash 和 Clash Verge Rev 有什么区别？
两者底层都使用 Mihomo 内核，但 Clash Verge Rev 基于 Tauri+Rust（专注桌面端），而 FlClash 基于 Flutter（原生横跨 Windows、macOS、Linux 与 Android，界面统一且支持 WebDAV 同步）。

### FlClash 在 Android 上耗电吗？
FlClash 采用 Flutter 渲染 UI 搭配原生 Go 编译的 Mihomo 内核，日常后台运行时 UI 休眠，整体功耗与 Clash Meta for Android 处于同一水平。

### FlClash 支持机场的一键导入吗？
支持。FlClash 已注册 `clash://` URL Scheme，在浏览器点击支持 Clash 一键导入的机场按钮即可直接唤起 FlClash 拉取配置。
