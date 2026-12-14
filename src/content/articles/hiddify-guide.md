---
title: "Hiddify 跨平台客户端教程：sing-box 内核、多协议支持与订阅导入全解"
seoTitle: "Hiddify 使用教程：全平台下载安装、sing-box 内核配置与多协议订阅导入｜网梯实验室"
description: "Hiddify（Hiddify Next）跨平台开源客户端完整指南，覆盖 Windows、macOS、Android、iOS 安装包选择、sing-box 多协议支持、地区分流预设与常见连接排错。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "all"
pubDate: "2026-04-12"
updatedDate: "2026-04-12"
keywords:
  - "Hiddify 教程"
  - "Hiddify 客户端"
  - "sing-box 客户端"
  - "跨平台代理工具"
featured: false
isHowTo: true
faqs:
  - q: "Hiddify 和 Clash Verge Rev、v2rayN 有什么区别？"
    a: "Hiddify 基于新一代 sing-box 内核开发，原生通吃 Clash、v2ray、sing-box 等多种订阅格式，支持 VLESS Reality、Hysteria2、TUIC、SSH 等前沿协议，且在 Windows、macOS、Linux、Android 与 iOS 上拥有完全统一的界面体验。"
  - q: "导入订阅后国内网站也走代理变慢了怎么办？"
    a: "这是因为没有将「地区（Region）」设为中国。进入 Hiddify「设置 → 配置选项 → 地区」，将其修改为「中国（China）」，客户端会自动启用国内域名与 IP 直连分流规则。"
  - q: "Windows 或 macOS 开启 VPN（TUN）模式提示权限不足怎么办？"
    a: "在桌面端开启 VPN 模式需要管理员或系统服务权限。Windows 请右键 Hiddify 选择「以管理员身份运行」，macOS 则在弹出授权框时输入开机密码允许安装系统网络服务。"
  - q: "Hiddify 可以直接导入 Clash 机场的 YAML 订阅吗？"
    a: "可以。Hiddify 内置了订阅解析与转换引擎，无论是 Clash YAML、v2ray Base64 还是 sing-box JSON 订阅链接，均可以直接粘贴导入。"
---

如果你同时拥有 Windows 台式机、MacBook 和安卓/iPhone 手机，厌倦了在不同设备上学习完全不同的客户端操作逻辑，那么 **Hiddify**（原名 Hiddify Next）是目前最值得尝试的跨平台开源代理客户端。它底层基于性能强劲的 **sing-box** 内核，界面极简直观，几乎兼容市面上所有主流代理协议与机场订阅格式。本文将带你完成从安装到精准分流的全流程配置。

## 一、前置条件与核心优势

在开始使用 Hiddify 前，请先准备好以下两项基础条件：

1. **确认设备与系统版本**：Hiddify 支持 Windows 10/11、macOS 12+、Linux、Android 6.0+ 以及 iOS 15+（iOS 端需非中国大陆区 Apple ID 下载）。
2. **准备机场订阅链接**：任意主流格式的机场订阅均可（推荐使用支持多协议与专线传输的 [边缘节点](/brands/edgenova/) 通用订阅或 Clash 订阅）。

### 1.1 Hiddify 与主流客户端对比

| 对比维度 | Hiddify | Clash Verge Rev | v2rayN |
| :--- | :--- | :--- | :--- |
| **底层内核** | **sing-box**（单核全协议） | Mihomo（Clash.Meta） | Xray / sing-box 双核切换 |
| **覆盖平台** | Windows / macOS / Linux / Android / iOS | Windows / macOS / Linux | 仅 Windows（桌面端） |
| **支持协议** | VLESS Reality、Hysteria2、TUIC、Trojan、SSH、WireGuard 等 | VLESS Reality、Hysteria2、Trojan、SS 等 | VLESS、VMess、Trojan、Hysteria2 等 |
| **订阅兼容性** | 自动识别 Clash / v2ray / sing-box / 节点分享链接 | 仅限 Clash / Mihomo YAML 格式 | 原生支持 v2ray，Clash 需转译 |
| **上手难度** | **极低**（向导式地区预设，免写复杂规则） | 中等（适合精细化 YAML 覆写） | 中等（界面偏传统工程风） |

## 二、各平台下载与安装指南

请务必从 Hiddify 官方 GitHub Releases 或官方应用商店渠道下载安装包，切勿使用来源不明的第三方打包文件：

| 操作系统 | 推荐安装包 / 获取方式 | 安装注意事项 |
| :--- | :--- | :--- |
| **Windows** | `Hiddify-Windows-Setup-x64.exe`（或 `Portable.zip`） | 建议使用安装版以便正常注册系统服务；若杀毒软件误报请添加信任 |
| **macOS** | `Hiddify-MacOS.dmg`（通用架构包） | 拖入 Applications 后若提示“无法验证开发者”，在系统隐私设置中点击仍要打开 |
| **Android** | `Hiddify-Android-universal.apk`（或 `arm64-v8a.apk`） | 首次启动连接时需同意系统弹出的「创建 VPN 连接」授权请求 |
| **iOS** | App Store 搜索 **Hiddify** | 需使用美区、港区或日区等外区 Apple ID 登录下载 |

## 三、分步操作：初始化、导入订阅与连接

### 第一步：设置语言与地区分流预设（关键）

很多新手安装 Hiddify 后直接连接，结果发现百度、微信甚至淘宝都走了海外代理，原因就是漏掉了初始化的**地区预设**：

1. 首次打开 Hiddify，点击左上角或侧边栏的 **设置（Settings）** → **通用设置**，将界面语言设为 **简体中文**。
2. 进入 **配置选项（Config Options）**，找到 **地区（Region）** 一栏，务必选择 **中国（China）**。
3. 选中「中国」后，sing-box 内核会自动加载国内直连规则集（包含常见国内域名与 CN IP 段），无需手动编写繁琐的分流配置。

### 第二步：导入机场订阅链接

Hiddify 支持多种极速导入方式，推荐优先使用「从剪贴板添加」：

1. 登录机场控制台（如 [边缘节点](/brands/edgenova/) 官网后台），点击复制订阅链接。
2. 打开 Hiddify 主界面，点击中间硕大的 **+** 号（或右上角「新建配置」）。
3. 选择 **从剪贴板添加（Add From Clipboard）**，客户端会自动识别链接并拉取节点列表。
4. 如果当前网络环境无法直连拉取订阅，可先用其他可用节点连网，或者下载机场的配置文件后选择 **手动输入 / 本地导入**。

### 第三步：选择代理模式与测速连接

在 Hiddify 首页底部或设置页的「系统代理 / 服务模式」中，提供三种工作模式：

| 工作模式 | 接管范围 | 权限要求 | 推荐场景 |
| :--- | :--- | :--- | :--- |
| **仅代理（Proxy Only）** | 仅开启本地混合端口（默认 `12334`），不改系统设置 | 普通权限 | 配合浏览器插件（如 SwitchyOmega）或开发工具手动指定端口 |
| **系统代理（System Proxy）** | 自动接管系统浏览器与遵循系统代理的桌面软件 | 普通权限 | **桌面端日常浏览网页首选**，低功耗且稳定 |
| **VPN（TUN 模式）** | 创建虚拟网卡接管全机所有 TCP/UDP 流量 | 需管理员/系统 VPN 权限 | 移动端默认模式；桌面端玩游戏、终端命令行必备 |

1. 桌面端日常使用建议在「设置 → 服务模式」中选中 **系统代理**。
2. 回到首页，点击中央圆形的 **点击连接** 按钮。
3. 点击底部或右侧的 **代理（Proxies）** 标签页，点击右上角测速按钮对节点进行延迟测试，挑选延迟最低的可用节点（也可保持默认的 `自动选择 Auto` 组，由内核自动切换最快节点）。

## 四、进阶技巧：sing-box 内核与分流优化

1. **开启分片（TLS Fragment）与绕过局域网**：在「配置选项」中，保持 **绕过局域网（Bypass LAN）** 开启，防止连接打印机或 NAS 失败；在特殊网络环境下可按需开启 **TLS 分片** 以提升握手成功率。
2. **自定义 DNS 设置**：默认情况下，Hiddify 会为直连域名分配国内 DNS（如阿里/腾讯 DoH），为海外域名分配远端加密 DNS（如 Cloudflare/Google DoH），有效防止 DNS 污染与泄漏。若出现特定网站解析异常，可在「DNS 选项」中核对配置。
3. **订阅自动更新**：在首页点击当前订阅卡片的编辑图标，开启 **自动更新（Auto Update）** 并设置间隔为 `12` 小时，避免节点 IP 更换后无法连接。更多内核原理可参考 [sing-box 核心教程](/articles/sing-box-guide/)，或访问 [客户端教程中心](/tutorials/) 探索其他工具。

### 4.1 多设备协同与配置备份建议

由于 Hiddify 在桌面端与手机端采用完全一致的配置结构，当你在电脑端调好分流选项、DNS 策略与端口参数后，可以直接在「设置 → 导出配置 / 备份」中生成一份配置快照，或者在各端使用同一条机场订阅链接并统一将地区设为「中国」。如果你平时经常在公司内网与家庭 Wi-Fi 之间切换，建议关闭不必要的全局路由选项，保持「绕过局域网」与「自动选择（Auto）」策略组开启，这样无论切换到哪种网络环境，sing-box 内核都能在数秒内重新探测最低延迟的可用节点，省去频繁手动切换的麻烦。

## 五、常见错误排查

1. **点击连接后报错 `Start service failed` 或权限不足**
   - **原因**：桌面端选择了 `VPN` 模式但未赋予管理员/Root 权限，或与电脑上同时开启的其他 VPN/加速器虚拟网卡冲突。
   - **解决**：彻底退出 Clash、v2rayN 等其他代理软件；Windows 右键 Hiddify 选择「以管理员身份运行」，或将模式切回「系统代理」。
2. **导入订阅时提示 `Failed to parse config` 或节点数为 0**
   - **原因**：机场订阅已过期、流量耗尽，或接口域名在本地网络被屏蔽导致返回了空白错误页。
   - **解决**：先登录机场网页端确认套餐状态，若网页正常但客户端拉取失败，可查阅 [连接异常排查指南](/connection-help/) 检查本地网络与 DNS 环境。
3. **手机端（Android）锁屏几分钟后断网**
   - **原因**：安卓系统后台省电策略清理了 VPN 进程。
   - **解决**：进入手机系统设置，将 Hiddify 的电池优化设为「无限制」，并在多任务界面将其卡片锁定。
4. **开启代理后所有网页都打不开，但节点延迟测速正常**
   - **原因**：可能是本地端口（默认 `12334`）被其他程序占用，或上次异常退出残留了系统的代理设置。
   - **解决**：进入「设置 → 入站设置」更换混合端口（如改为 `12335`），或先关闭 Hiddify 的系统代理开关再重新开启。
5. **iOS 端在后台运行一段时间后自动断开连接**
   - **原因**：iOS 对 VPN 扩展的内存限制较为严格（通常不超过 50MB），若机场订阅包含过多冗余路由规则会导致内存溢出。
   - **解决**：在 Hiddify 地区设置中仅保留必要的「中国」分流预设，避免叠加过多外部庞大规则集。

## 六、常见问题（FAQ）

### Hiddify 和 Clash Verge Rev、v2rayN 有什么区别？
Hiddify 基于新一代 sing-box 内核开发，原生通吃 Clash、v2ray、sing-box 等多种订阅格式，支持 VLESS Reality、Hysteria2、TUIC、SSH 等前沿协议，且在 Windows、macOS、Linux、Android 与 iOS 上拥有完全统一的界面体验。

### 导入订阅后国内网站也走代理变慢了怎么办？
这是因为没有将「地区（Region）」设为中国。进入 Hiddify「设置 → 配置选项 → 地区」，将其修改为「中国（China）」，客户端会自动启用国内域名与 IP 直连分流规则。

### Windows 或 macOS 开启 VPN（TUN）模式提示权限不足怎么办？
在桌面端开启 VPN 模式需要管理员或系统服务权限。Windows 请右键 Hiddify 选择「以管理员身份运行」，macOS 则在弹出授权框时输入开机密码允许安装系统网络服务。

### Hiddify 可以直接导入 Clash 机场的 YAML 订阅吗？
可以。Hiddify 内置了订阅解析与转换引擎，无论是 Clash YAML、v2ray Base64 还是 sing-box JSON 订阅链接，均可以直接粘贴导入。
