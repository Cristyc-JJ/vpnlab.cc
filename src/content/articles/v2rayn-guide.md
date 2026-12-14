---
title: "v2rayN 使用教程：Windows 下载选包、多内核切换与系统代理路由配置"
seoTitle: "v2rayN 使用教程：Windows 客户端下载、Xray/sing-box 内核切换与分流设置｜网梯实验室"
description: "详细的 Windows 端 v2rayN 配置教程，涵盖 WithCore 完整包选择、订阅分组导入、Xray 与 sing-box 内核切换、系统代理模式及路由规则排错。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "windows"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "v2rayN 教程"
  - "v2rayN 下载"
  - "v2rayN 内核切换"
  - "Windows 代理软件"
featured: false
isHowTo: true
faqs:
  - q: "下载 v2rayN 时应该选 zz_v2rayN-With-Core.zip 还是不带 Core 的版本？"
    a: "新手和日常使用强烈建议直接下载带 Core 的完整压缩包（如 v2rayN-windows-64-With-Core.zip），里面已经预置了 Xray-core、sing-box 与 Mihomo 内核，解压即用。"
  - q: "v2rayN 怎么切换内核（Xray vs sing-box）？"
    a: "可在菜单栏「设置 → 路由设置」或各节点/订阅的内核类型设置中指定 CoreType，新版 v2rayN 也支持针对 Hysteria2、VLESS 等协议自动匹配最佳内核。"
  - q: "为什么开启系统代理后浏览器还是无法访问外网？"
    a: "首先右键托盘图标确认系统代理已设为「自动配置系统代理」，其次检查浏览器是否安装了 SwitchyOmega 或其他代理插件抢占了控制权，建议先停用冲突插件。"
---

v2rayN 是 Windows 平台历史最悠久、稳定性极高的开源代理客户端。新版 v2rayN 已经支持同时调度 **Xray-core**、**sing-box** 与 **Mihomo** 多套内核，不仅适合单节点玩家，也能流畅导入机场通用订阅。

## 一、Windows 下载与安装包选择

前往 v2rayN 官方 GitHub Releases 页面下载安装包：

| 压缩包名称后缀 | 包含内容 | 适用人群 |
| :--- | :--- | :--- |
| `windows-64-With-Core.zip` | 主程序 + Xray / sing-box / Mihomo 全套内核 | **绝大多数 Windows 用户首选** |
| `windows-64-SelfContained.zip` | 含 .NET 8 运行时（不含核心） | 未安装 .NET 8 桌面运行时的纯净系统 |
| `windows-64.zip` | 仅主程序（体积最小） | 已有旧版目录，仅覆盖升级主程序 |

### 1.1 解压与运行准备

1. **不要直接拖到桌面或中文路径下**，建议解压到纯英文目录如 `D:\Tools\v2rayN\`。
2. 双击 `v2rayN.exe` 启动。若系统弹窗提示缺少 `.NET Desktop Runtime 8.0`，按提示前往微软官网下载安装 x64 版本即可。
3. 首次运行后，程序会最小化到 Windows 右下角系统托盘（一个蓝色 `V` 字图标）。

## 二、导入机场订阅与测速

1. 登录机场后台（如提供全协议节点支持的 [边缘节点](/brands/edgenova/)），复制 **v2ray / 通用订阅链接**。
2. 打开 v2rayN 主界面，点击顶部菜单 **订阅分组 → 订阅分组设置**。
3. 点击 **添加**，填写 **备注（Remarks）**（如 `EdgeNova`），将订阅链接粘贴到 **可选地址（Url）** 中，点击确定。
4. 回到主界面，点击 **订阅分组 → 更新全部订阅（不通过代理）**（若当前网络无法直连订阅域名，可先开启代理后选择「通过代理更新」）。
5. 全选节点（`Ctrl + A`），按 `Ctrl + R` 进行 **真连接延迟测试（RealPing）**，随后选中延迟最低的节点并按 `Enter` 设为活动服务器。

## 三、系统代理与 TUN 模式设置

在 v2rayN 底部状态栏或托盘右键菜单中，可以快速切换流量接管方式：

| 模式选项 | 接管方式 | 特点与适用场景 |
| :--- | :--- | :--- |
| **清除系统代理** | 不接管系统流量 | 仅保留本地 `10808`/`10809` 端口供特定软件手动调用 |
| **自动配置系统代理** | 修改 Windows IE/系统代理设置 | **日常上网首选**，Chrome/Edge/Firefox 自动生效 |
| **开启 Tun** | 创建虚拟网卡接管全局流量 | 适合命令行、游戏、UWP 等不走系统代理的程序（需管理员权限运行 v2rayN） |

### 3.1 路由规则（分流模式）选择

在底部状态栏左侧的 **路由（Routing）** 下拉框中，通常有以下预设：
- **绕过大陆（Bypass mainland）**：国内 IP 与域名直连，海外走代理，日常最推荐。
- **全局（Global）**：所有流量强制走代理节点。
- **黑名单（Blacklist）**：仅特定列表走代理，其余直连。

## 四、多内核切换技巧

v2rayN 的一大特色是支持按协议灵活调度内核：
1. 进入 **设置 → Core 类型设置**，可以看到 `VLESS`、`VMess`、`Trojan`、`Shadowsocks`、`Hysteria2`、`TUIC` 各自对应的默认内核。
2. 一般建议：`VLESS` / `VMess` / `Trojan` 保持默认 **Xray** 或 **sing_box**；`Hysteria2` 与 `TUIC` 保持 **sing_box**，兼容性最好。
3. 如需体验完整 Clash 规则集生态，也可在 [客户端教程中心](/tutorials/) 查看 Clash Verge Rev 或 FlClash。

## 五、常见报错与排查

- **系统时间不同步导致节点全部 `-1` 超时**：VMess/VLESS/Trojan 对本机与服务器时间差非常敏感（通常要求误差在 90 秒内）。右键 Windows 任务栏时间 →「调整日期和时间」→ 点击「立即同步」。
- **更新订阅失败 / 提示 `SSL connection could not be established`**：本地直连被拦截，或系统代理残留了失效端口。先将系统代理设为「清除系统代理」，或开启「允许不安全连接」后重试；也可参考 [网络知识库](/knowledge/) 排查 TLS 握手问题。
- **开启 Tun 模式无网络**：必须右键 `v2rayN.exe` 选择「以管理员身份运行」，并确认本地防火墙（如 Windows Defender 或第三方安全卫士）没有拦截 `sing-box.exe` 的虚拟网卡权限。

## 六、常见问题（FAQ）

### 下载 v2rayN 时应该选 zz_v2rayN-With-Core.zip 还是不带 Core 的版本？
新手和日常使用强烈建议直接下载带 Core 的完整压缩包（如 `v2rayN-windows-64-With-Core.zip`），里面已经预置了 Xray-core、sing-box 与 Mihomo 内核，解压即用。

### v2rayN 怎么切换内核（Xray vs sing-box）？
可在菜单栏「设置 → Core 类型设置」或单个节点编辑页中指定 CoreType，新版 v2rayN 也支持针对 Hysteria2、VLESS 等协议自动匹配最佳内核。

### 为什么开启系统代理后浏览器还是无法访问外网？
首先右键托盘图标确认系统代理已设为「自动配置系统代理」，其次检查浏览器是否安装了 SwitchyOmega 或其他代理插件抢占了控制权，建议先停用冲突插件。
