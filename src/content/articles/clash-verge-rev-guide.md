---
title: "Clash Verge Rev 完整教程：Windows 与 macOS 下载选包、订阅导入与 TUN 分流"
seoTitle: "Clash Verge Rev 使用教程：安装选包、订阅导入、TUN 模式与规则分流｜网梯实验室"
description: "详尽的 Clash Verge Rev 桌面端配置指南，覆盖 Windows x64/ARM64 与 macOS Apple Silicon 选包、机场订阅导入、TUN 虚拟网卡开启及 Mihomo 分流排错。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "windows"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "Clash Verge Rev 教程"
  - "Clash Verge Rev 下载"
  - "Clash Verge Rev TUN 模式"
  - "Mihomo 桌面客户端"
featured: true
isHowTo: true
faqs:
  - q: "Clash Verge Rev 和原版 Clash Verge 有什么区别？"
    a: "原版 Clash Verge 已停止维护，Clash Verge Rev 是社区接力维护的活跃分支，内置最新 Mihomo（原 Clash.Meta）内核，支持 VLESS Reality、Hysteria2 等新协议并持续修复系统代理与 TUN 权限问题。"
  - q: "开启 TUN 模式后网页打不开怎么办？"
    a: "请先确认已安装系统服务（Service Mode）并以管理员/root 权限激活，同时检查配置文件中是否开启了 dns.enable 与 fake-ip 模式，避免本地 DNS 解析死循环。"
  - q: "Windows 选 setup.exe 还是 portable.zip？"
    a: "日常固定使用推荐安装版（setup.exe），可自动注册开机自启与服务模式；U 盘随身携带或免安装环境可选便携版（portable.zip），但开启 TUN 仍需手动以管理员身份安装服务。"
---

Clash Verge Rev 是目前 Windows 与 macOS 桌面端最主流的开源代理客户端之一，底层默认集成 Mihomo（原 Clash.Meta）内核，兼顾图形化易用性与细粒度规则控制。如果你正在为 [边缘节点](/brands/edgenova/) 等支持 Clash/Mihomo 订阅的机场寻找桌面客户端，本文将带你从选包安装一路配通到 TUN 全局接管。

## 一、下载与安装包选择

请优先从 GitHub Releases 获取官方签名包，避免使用来路不明的第三方修改版。安装前先核对本机 CPU 架构与系统版本。

| 操作系统 | 芯片/架构 | 推荐安装包后缀 | 适用说明 |
| :--- | :--- | :--- | :--- |
| Windows 10/11 | Intel / AMD 64位 | `x64-setup.exe` | 日常主力首选，支持注册服务模式 |
| Windows 10/11 | Snapdragon ARM64 | `arm64-setup.exe` | 骁龙本专用，避免转译损耗性能 |
| macOS | Apple Silicon (M1–M4) | `aarch64.dmg` | 原生 ARM 指令集，功耗与发热最低 |
| macOS | Intel 芯片 | `x64.dmg` | 老款 Intel Mac 专用 |

### 1.1 Windows 安装注意事项

安装时建议保留默认路径（或无中文/空格路径）。若启动后提示缺少 WebView2 Runtime，前往微软官网安装 Evergreen Standalone Installer 即可。

### 1.2 macOS 首次打开提示“已损坏”处理

由于未走 Mac App Store 签名流程，macOS 可能会拦截首次启动。打开「终端」，执行以下命令移除隔离属性后再双击运行：

```bash
xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

## 二、导入机场订阅与更新策略

### 2.1 一键导入或手动粘贴订阅链接

1. 登录机场控制台（例如支持 IPLC 专线的 [边缘节点](/brands/edgenova/)），复制 **Clash / Mihomo 通用订阅链接**。
2. 打开 Clash Verge Rev，进入左侧 **订阅（Profiles）** 页面。
3. 将链接粘贴到顶部输入框，点击 **导入（Import）**。
4. 导入成功后，点击该配置卡片使其处于选中高亮状态（绿色边框或激活标识）。

### 2.2 设置定时更新与 User-Agent

在订阅卡片右上角点击菜单 → **编辑信息**：

- **更新间隔（Update Interval）**：建议设为 `720` 分钟（12 小时）或 `1440` 分钟，避免频繁拉取触发机场限流。
- **User-Agent**：保持默认 `clash.meta` 或 `clash-verge`，确保机场下发包含 VLESS/Hysteria2 的完整节点配置。

## 三、系统代理 vs TUN 模式配置

很多新手会混淆「系统代理」和「TUN 模式」，二者的接管层级截然不同：

| 对比维度 | 系统代理（System Proxy） | TUN 模式（虚拟网卡） |
| :--- | :--- | :--- |
| 接管范围 | 仅限遵循系统 HTTP/SOCKS 设置的浏览器与软件 | 全局 IP 层接管，涵盖命令行、游戏、Docker、UWP 应用 |
| 权限要求 | 普通用户权限即可 | 需安装 Service Mode（服务模式）并授权 |
| UDP / 游戏支持 | 不支持原生 UDP 转发 | 完整支持 UDP 与 ICMP |
| 耗电与性能 | 极低 | 略高，但现代 CPU 可忽略 |

### 3.1 如何正确开启 TUN 模式

1. 进入 Clash Verge Rev 的 **设置（Settings）** 页面。
2. 找到 **Clash 设置 → 服务模式（Service Mode）**，点击右侧盾牌图标安装并启用系统服务（Windows 需通过 UAC 弹窗，macOS 需输入开机密码）。
3. 确认服务状态变为绿色 **Active** 后，回到首页或设置页打开 **TUN 模式** 开关。
4. 建议将 **堆栈（Stack）** 设为 `mixed` 或 `system`（Windows 兼容性较好），并确保开启 **DNS 劫持（Auto Route / Hijack DNS）**。

> 若仅日常浏览网页与使用常规软件，开启「系统代理」+「Rule（规则模式）」即可；若需让终端 `git`、`curl`、Python 脚本或桌面游戏走代理，再开启 TUN 模式。更多协议与网络栈原理可延伸阅读 [网络知识库](/knowledge/)。

## 四、规则分流与节点选择

1. 在左侧 **代理（Proxies）** 页面，顶部模式切换为 **规则（Rule）**。
2. 展开核心策略组（通常名为 `Proxy` 或 `节点选择`），点击右上角闪电图标进行 **URL-Test 延迟测速**。
3. 根据业务选择低延迟节点（如日常浏览选香港/新加坡 IPLC，AI 服务选美国/日本原生节点）。
4. 若需要局部调整分流规则，可在 **订阅 → 右键 → 覆写（Script / Merge）** 中添加自定义 `rules` 或 `dns` 片段，而不必每次手动修改原订阅文件。

## 五、常见报错与排查

- **报错 `Parse config failed` 或节点全部消失**：订阅链接可能包含机场返回的纯文本提示（如到期提醒）而非 YAML，尝试在浏览器中打开订阅链接确认返回内容，或切换 User-Agent 为 `clash.meta`。
- **开启 TUN 后微信/国内网站变慢或断网**：检查 **系统代理** 是否与第三方 VPN/加速器冲突；若同时开了系统代理和 TUN，部分软件会出现回环，可尝试仅保留 TUN 模式。
- **端口被占用（`listen tcp 127.0.0.1:7897: bind: address already in use`）**：后台残留了旧版 Clash 进程，或本地其他软件占用了 `7897` 端口。进入 **设置 → Clash 端口** 修改为 `17890` 等未占用端口即可。
- **找不到其他平台教程？** 查看 [全平台客户端教程中心](/tutorials/) 获取移动端与内核进阶配置。

## 六、常见问题（FAQ）

### Clash Verge Rev 和原版 Clash Verge 有什么区别？
原版 Clash Verge 已停止维护，Clash Verge Rev 是社区接力维护的活跃分支，内置最新 Mihomo（原 Clash.Meta）内核，支持 VLESS Reality、Hysteria2 等新协议并持续修复系统代理与 TUN 权限问题。

### 开启 TUN 模式后网页打不开怎么办？
请先确认已安装系统服务（Service Mode）并以管理员/root 权限激活，同时检查配置文件中是否开启了 `dns.enable` 与 `fake-ip` 模式，避免本地 DNS 解析死循环。

### Windows 选 setup.exe 还是 portable.zip？
日常固定使用推荐安装版（setup.exe），可自动注册开机自启与服务模式；U 盘随身携带或免安装环境可选便携版（portable.zip），但开启 TUN 仍需手动以管理员身份安装服务。
