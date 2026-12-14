---
title: "Clash Verge Rev macOS 完整教程：Apple Silicon / Intel 选包、系统代理与增强模式"
seoTitle: "Clash Verge Rev macOS 教程：M系列芯片选包、已损坏修复与 TUN 增强模式配置｜网梯实验室"
description: "专为 Mac 用户打造的 Clash Verge Rev 完整指南，涵盖 Apple Silicon 与 Intel 芯片选包、macOS 未知开发者拦截修复、系统代理与 TUN 增强模式授权及日常排错。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "macos"
pubDate: "2026-04-12"
updatedDate: "2026-04-12"
keywords:
  - "Clash Verge Rev macOS"
  - "Mac Clash 教程"
  - "Apple Silicon Clash"
  - "macOS TUN 增强模式"
featured: false
isHowTo: true
faqs:
  - q: "Mac 打开 Clash Verge Rev 提示“已损坏，无法打开”怎么办？"
    a: "这是 macOS Gatekeeper 对未上架 App Store 应用的拦截。只需打开「终端」，输入 xattr -rd com.apple.quarantine \"/Applications/Clash Verge.app\" 并回车，即可移除隔离标记正常启动。"
  - q: "M1/M2/M3/M4 芯片 Mac 应该下载哪个安装包？"
    a: "Apple Silicon（M 系列）芯片必须选择后缀为 aarch64.dmg 的原生 ARM 安装包；仅搭载 Intel 处理器的老款 Mac 才选择 x64.dmg。"
  - q: "macOS 开启 TUN 增强模式后，为什么隔空投送（AirDrop）或公司内网连不上了？"
    a: "开启 TUN 后虚拟网卡会接管全机 IP 流量。请确保配置文件中的 tun.auto-route 正常生效，并将局域网段（如 192.168.0.0/16、10.0.0.0/8）以及公司内网域名加入直连跳过列表（skip-proxy 或 DIRECT 规则）。"
  - q: "系统代理和 TUN 增强模式在 macOS 上日常应该开哪一个？"
    a: "日常使用 Safari、Chrome 等浏览器推荐仅开启「系统代理」，功耗最低且不干扰局域网功能；当需要在终端运行 git、brew、curl、Python 脚本或 Docker 拉取镜像时，再开启「TUN 模式」。"
---

对于 macOS 用户而言，原版 ClashX 与 ClashX Pro 停止更新后，内置最新 Mihomo（原 Clash.Meta）内核的 **Clash Verge Rev** 已成为 Mac 平台上最稳定、功能最完善的开源代理客户端。无论是搭载 Apple Silicon（M1 至 M4 系列）的 MacBook，还是仍在服役的 Intel Mac，都能获得原生架构的低功耗体验。本文将带你从零完成 Mac 端的选包安装、安全拦截放行、订阅导入以及系统代理与 TUN 增强模式配置。

## 一、前置条件与准备事项

在开始配置之前，请确认你已满足以下条件：

1. **系统版本要求**：建议使用 **macOS 12 (Monterey) 及以上版本**，过旧的系统可能导致 WebKit 渲染异常或服务模式无法注册。
2. **确认本机芯片架构**：点击屏幕左上角苹果图标 `` → **关于本机**，查看「芯片」或「处理器」一栏是 **Apple M1/M2/M3/M4** 还是 **Intel**。
3. **有效机场订阅**：提前准备好支持 Clash 或 Mihomo 格式的机场订阅链接（例如支持 IPLC/IEPL 专线及全协议下发的 [边缘节点](/brands/edgenova/)）。

## 二、Mac 安装包选择与安全放行对比

从 GitHub Releases 下载官方安装包时，请务必根据芯片架构准确选包，避免通过 Rosetta 2 转译运行造成额外电量损耗：

| 芯片类型 | 对应机型示例 | 推荐安装包后缀 | 架构特性与说明 |
| :--- | :--- | :--- | :--- |
| **Apple Silicon** | M1 / M2 / M3 / M4 系列 MacBook、Mac mini、Mac Studio | `aarch64.dmg` | 原生 ARM64 指令集，内存占用低、续航表现最佳 |
| **Intel 芯片** | 2020 年及更早的 Intel 处理器 Mac | `x64.dmg` | 原生 x86_64 指令集，兼容老款 macOS 设备 |

### 2.1 拖拽安装与首次启动拦截处理

1. 双击下载好的 `.dmg` 镜像文件，将 **Clash Verge** 图标拖拽至右侧的 `Applications`（应用程序）文件夹中。
2. 首次在「启动台」或「应用程序」打开时，macOS 极有可能弹窗提示 **“Clash Verge 已损坏，无法打开，你应该将它移到废纸篓”** 或 **“无法验证开发者”**。
3. 打开系统自带的 **终端（Terminal）**，完整复制并执行以下命令（若提示输入密码，盲打开机密码后回车即可）：

```bash
xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"
```

4. 执行完毕后重新双击 **Clash Verge.app**，即可顺利进入主界面。如果在「系统设置 → 隐私与安全性」底部仍出现“仍要打开”按钮，点击确认并输入密码放行即可。

## 三、分步操作：导入订阅与基础运行

### 第一步：导入机场订阅链接

1. 登录你的机场用户后台（例如在 [边缘节点](/brands/edgenova/) 控制台），找到「一键导入」或「复制 Clash 订阅地址」。
2. 打开 Clash Verge Rev，点击左侧导航栏的 **订阅（Profiles）**。
3. 将复制好的订阅链接粘贴到顶部输入框中，点击右侧 **导入（Import）** 按钮。
4. 导入成功后，下方会出现对应的配置卡片。**务必单击该卡片**，使其边缘亮起高亮选中状态，否则内核不会加载该配置。

### 第二步：核对订阅更新参数

点击选中卡片右上角的菜单图标 → **编辑信息（Edit Info）**：
- **更新间隔（Update Interval）**：建议填写 `720`（每 12 小时自动更新一次）或 `1440`（每 24 小时），既能及时同步节点变更，又不会因高频请求触发机场限流。
- **User-Agent**：保持默认的 `clash.meta` 或 `clash-verge` 即可，确保机场服务器能下发包含 VLESS Reality、Hysteria2 等新协议的完整节点。

### 第三步：节点测速与选择分流模式

1. 切换到左侧 **代理（Proxies）** 页面，确保顶部模式处于 **规则（Rule）** 状态（国内直连、海外走代理）。
2. 展开核心策略组（通常命名为 `节点选择` 或 `Proxy`），点击右上角的闪电测速图标，等待各节点返回延迟数值（ms）。
3. 优先选择延迟较低（通常 30ms–120ms）且地区符合需求的节点（如香港、日本、新加坡或美国节点）。

## 四、macOS 系统代理与 TUN 增强模式配置

在 Mac 上使用代理，最核心的抉择是开启「系统代理」还是「TUN 增强模式」。两者在底层原理、权限需求及适用软件上有明显区别：

| 对比维度 | 系统代理（System Proxy） | TUN 增强模式（虚拟网卡） |
| :--- | :--- | :--- |
| **接管机制** | 修改 macOS 网络设置中的 HTTP/SOCKS 代理端口 | 在内核层创建 `utun` 虚拟网卡接管全机 IP 流量 |
| **适用软件** | Safari、Chrome、Edge、Telegram 等遵循系统代理的应用 | 终端命令行（`git`、`brew`、`curl`）、Docker、部分桌面客户端 |
| **权限需求** | 普通用户权限即可直接开关 | 必须安装 **Service Mode（服务模式）** 并输入开机密码授权 |
| **局域网与功耗** | 几乎零额外功耗，不影响隔空投送与局域网共享 | 功耗略微增加，需配置私有网段跳过以防影响局域网设备 |

### 4.1 开启系统代理（日常推荐）

1. 进入左侧 **设置（Settings）** 页面，找到 **系统设置** 区块。
2. 打开 **系统代理（System Proxy）** 右侧开关。此时菜单栏顶部图标会变为激活状态，网页流量已开始按规则分流。
3. 建议顺便开启 **开机自启（Auto Launch）** 与 **静默启动（Silent Start）**，避免每次重启 Mac 都要手动开启。

### 4.2 安装服务模式并开启 TUN 增强模式

如果你是开发者，需要让 Mac 终端里的 `Homebrew`、`npm`、`pip` 或 `git` 自动走代理，又不想手动在 `.zshrc` 里配置环境变量，请按以下步骤开启 TUN 模式：

1. 在 Clash Verge Rev 的 **设置（Settings）** 中找到 **Clash 设置 → 服务模式（Service Mode）**。
2. 点击右侧的 **盾牌/安装图标**，在弹出的系统授权框中输入你的 Mac 开机密码并点击「好」。
3. 等待几秒后，服务状态显示为绿色 **Active**（已激活）。
4. 回到设置顶部或侧边栏快捷开关，打开 **TUN 模式**。建议将 **堆栈（Stack）** 设为 `mixed` 或 `system`，并开启 **自动配置路由（Auto Route）** 与 **DNS 劫持**。

> 想深入了解系统代理与虚拟网卡在底层网络栈上的差异，可以参考 [TUN 模式与系统代理对比解析](/articles/tun-vs-system-proxy/)；若需要跨平台配置指南，也可前往 [客户端教程中心](/tutorials/) 查看 Windows 与移动端教程。

### 4.3 针对 macOS 生态的精细化优化（跳过局域网与绕过清单）

在 MacBook 上同时使用隔空投送（AirDrop）、通用控制（Universal Control）、时间机器（Time Machine）局域网备份或连接公司内部 Git/Wiki 时，建议在 Clash Verge Rev 的 **设置 → 系统代理设置 → 代理绕过（Bypass）** 中保留默认的局域网绕过列表（如 `127.0.0.1`、`localhost`、`192.168.0.0/16`、`10.0.0.0/8`、`*.local`）。如果你同时开启了 TUN 模式，还可以在全局扩展配置中确认 `tun.route-exclude-address` 已排除内网网段，这样既能让终端工具无缝走代理，又能保证苹果生态设备之间高速直连互通，避免内网传输流量误入海外节点造成卡顿与流量浪费。

## 五、macOS 常见错误排查

1. **开启系统代理后，终端里 `curl` 或 `brew` 依然超时**
   - **原因**：macOS 终端默认不读取系统 HTTP 代理设置。
   - **解决**：要么在 Clash Verge Rev 菜单栏点击「复制环境变量」粘贴到终端临时生效，要么直接按照上文开启 **TUN 模式** 全局接管。
2. **Mac 休眠唤醒后，网页突然打不开或一直转圈**
   - **原因**：Mac 合盖休眠后网卡休眠唤醒，导致旧的 TCP 连接或虚拟网卡路由表未及时刷新。
   - **解决**：关闭再重新打开一次「系统代理」或「TUN 模式」开关，或在连接页点击「关闭所有连接（Close All）」重建会话。
3. **订阅导入提示 `Invalid YAML` 或拉取超时**
   - **原因**：复制的可能是 v2ray Base64 格式而非 Clash YAML 格式，或当前网络屏蔽了机场订阅域名。
   - **解决**：确认复制的是 Clash/Mihomo 专用链接；若直连拉取失败，可查阅 [连接异常排查指南](/connection-help/) 获取备用拉取思路。
4. **卸载重装后 Service Mode 无法安装**
   - **原因**：旧版本残留的系统服务文件未清理干净，或上次卸载时直接把应用拖入废纸篓而未先在软件内停用服务。
   - **解决**：打开终端检查 `/Library/LaunchDaemons/` 下是否有旧的 `clash-verge-service` plist 文件，卸载重装后重新点击服务安装即可。
5. **Safari 无法打开网页但 Chrome 正常**
   - **原因**：Safari 默认启用了 iCloud 专用代理或系统代理缓存未刷新。
   - **解决**：前往「系统设置 → Apple ID → iCloud」暂时关闭专用代理，并重启一次 Safari 即可恢复正常。

## 六、常见问题（FAQ）

### Mac 打开 Clash Verge Rev 提示“已损坏，无法打开”怎么办？
这是 macOS Gatekeeper 对未上架 App Store 应用的拦截。只需打开「终端」，输入 `xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"` 并回车，即可移除隔离标记正常启动。

### M1/M2/M3/M4 芯片 Mac 应该下载哪个安装包？
Apple Silicon（M 系列）芯片必须选择后缀为 `aarch64.dmg` 的原生 ARM 安装包；仅搭载 Intel 处理器的老款 Mac 才选择 `x64.dmg`。

### macOS 开启 TUN 增强模式后，为什么隔空投送（AirDrop）或公司内网连不上了？
开启 TUN 后虚拟网卡会接管全机 IP 流量。请确保配置文件中的 `tun.auto-route` 正常生效，并将局域网段（如 `192.168.0.0/16`、`10.0.0.0/8`）以及公司内网域名加入直连跳过列表（`skip-proxy` 或 `DIRECT` 规则）。

### 系统代理和 TUN 增强模式在 macOS 上日常应该开哪一个？
日常使用 Safari、Chrome 等浏览器推荐仅开启「系统代理」，功耗最低且不干扰局域网功能；当需要在终端运行 `git`、`brew`、`curl`、Python 脚本或 Docker 拉取镜像时，再开启「TUN 模式」。
