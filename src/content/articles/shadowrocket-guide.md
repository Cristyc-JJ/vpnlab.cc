---
title: "Shadowrocket 完整教程：外区 App Store 下载、订阅导入与全局路由设置"
seoTitle: "Shadowrocket 小火箭使用教程：外区下载、订阅添加、分流模式与排错｜网梯实验室"
description: "iPhone 与 iPad 必看的 Shadowrocket（小火箭）配置教程，涵盖外区 Apple ID 下载注意、一键与手动添加订阅、全局路由（配置/代理/直连）切换及常见连接排错。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "ios"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "Shadowrocket 教程"
  - "小火箭使用教程"
  - "Shadowrocket 订阅"
  - "iOS 代理客户端"
featured: true
isHowTo: true
faqs:
  - q: "国区 App Store 能搜到 Shadowrocket 吗？"
    a: "不能。Shadowrocket 已从中国区 App Store 下架，需要登录美区、港区或日区等非国区 Apple ID 购买下载（售价约 2.99 美元）。"
  - q: "Shadowrocket 的全局路由选「配置」还是「代理」？"
    a: "日常使用强烈建议选「配置」，它会根据内置或机场下发的分流规则让国内直连、海外走代理；仅在排查特定网站是否被规则误杀时，才临时切换为「代理」。"
  - q: "开启小火箭后提示「需要添加 VPN 配置」怎么办？"
    a: "这是 iOS 系统的正常权限提示，点击「允许」并输入锁屏密码或 Face ID 验证，系统才允许 Shadowrocket 建立本地虚拟网卡（NEPacketTunnelProvider）。"
---

Shadowrocket（俗称“小火箭”）是 iOS 与 iPadOS 平台上装机量最高、协议兼容性最全的代理客户端。它原生支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等协议，体积轻巧且省电。以下手把手带你完成下载、订阅导入与分流设置。

## 一、获取与安装（外区 App Store）

1. 在 iPhone「设置」或 App Store 右上角退出当前国区账号（**切勿在「设置 → iCloud」里退出**，仅在 App Store 媒体与购买项目中切换即可）。
2. 登录已购买 Shadowrocket 的非国区 Apple ID（如美区、港区、台区）。
3. 在 App Store 搜索 `Shadowrocket`（开发者为 `Shadow Launch Technology Limited`），确认图标与名称无误后下载安装。
4. 下载完成后，即可重新切回你的国区 App Store 账号，不影响已安装 App 的正常使用。

> 注意：不要在来历不明的网页或社交平台登录陌生人提供的“免费共享账号”到系统 iCloud，否则存在被远程锁机的风险。若需对比更多 iOS 导入方案，可参考 [iPhone 机场订阅导入指南](/articles/iphone-airport-import/)。

## 二、添加机场订阅链接

### 2.1 一键导入（最省事）

1. 在 Safari 浏览器中登录你的机场面板（例如提供高速 IPLC 专线的 [边缘节点](/brands/edgenova/)）。
2. 找到「一键导入 Shadowrocket」按钮并点击，系统会弹窗询问是否打开 Shadowrocket，点击 **打开** 即可自动拉取全部节点。

### 2.2 手动添加订阅（推荐，便于管理更新）

1. 复制机场提供的 **Shadowrocket 通用订阅链接**。
2. 打开 Shadowrocket，点击首页右上角 **+** 号。
3. **类型（Type）** 选择 **Subscribe**。
4. 将链接粘贴到 **URL** 栏，**备注（Remarks）** 可填机场名称（如 `EdgeNova`），点击右上角 **完成（Done）**。

### 2.3 开启自动更新订阅

进入底部 **设置（Settings）→ 订阅（Subscribe）**：
- 开启 **打开时更新（Update on Open）**。
- 开启 **后台自动更新（Auto Background Update）**，确保节点 IP 或端口变更时能无感同步。

## 三、全局路由与分流模式详解

Shadowrocket 首页的 **全局路由（Global Routing）** 决定了所有网络流量的走向，务必理解各选项含义：

| 全局路由模式 | 分流逻辑 | 适用场景 |
| :--- | :--- | :--- |
| **配置（Config）** | 按规则文件分流：国内直连、海外代理、广告屏蔽 | **日常主力首选**，兼顾速度与省流量 |
| **代理（Proxy）** | 所有流量强制走所选代理节点（含国内 App） | 临时测试连通性或规则排错 |
| **直连（Direct）** | 所有流量直接走本地网络，不经过代理 | 临时需要纯国内直连但不想断开 VPN 图标时 |
| **场景（Scene）** | 按 Wi-Fi / 蜂窝网络自动切换不同配置或直连 | 回家连特定 Wi-Fi 自动直连、出门切蜂窝自动代理 |

### 3.1 测试节点延迟与切换

1. 在首页列表点击 **连通性测试（Connectivity Test）**。
2. 建议将测试方式（设置 → 延迟测试方法）改为 **URL** 或 **TCP**，其中 URL 测试更能反映真实握手速度。
3. 选中延迟较低且稳定的节点（如 `20ms–80ms` 的香港或新加坡节点），打开顶部 **未连接** 开关即可启用。

## 四、常见报错与排查

- **点击连接后开关瞬间弹回**：通常是当前选中节点配置过期或被阻断，点击「连通性测试」确认节点非超时，或左滑订阅重新「更新」一次。
- **海外网站打不开但微信正常**：检查首页「全局路由」是否误选成了 **直连（Direct）**；若为 **配置（Config）**，进入底部「配置」页点击「恢复默认配置」或重新下载远程分流规则。
- **开启后部分国内 App 加载缓慢**：说明该 App 的域名未命中直连规则。可在「数据 → 代理日志」中查看该 App 请求的域名，或更换为内置最新 GeoIP/CN 规则的配置（参考 [网络知识库](/knowledge/)）。
- **App Store 切换回代理后无法下载应用**：部分区服下载资源走 CDN，可尝试将全局路由临时切到「配置」并关闭「分流规则中的 Apple 直连限制」或切换对应区服节点。
- 更多客户端对比与教程请访问 [客户端教程中心](/tutorials/)。

## 五、常见问题（FAQ）

### 国区 App Store 能搜到 Shadowrocket 吗？
不能。Shadowrocket 已从中国区 App Store 下架，需要登录美区、港区或日区等非国区 Apple ID 购买下载（售价约 2.99 美元）。

### Shadowrocket 的全局路由选「配置」还是「代理」？
日常使用强烈建议选「配置」，它会根据内置或机场下发的分流规则让国内直连、海外走代理；仅在排查特定网站是否被规则误杀时，才临时切换为「代理」。

### 开启小火箭后提示「需要添加 VPN 配置」怎么办？
这是 iOS 系统的正常权限提示，点击「允许」并输入锁屏密码或 Face ID 验证，系统才允许 Shadowrocket 建立本地虚拟网卡（NEPacketTunnelProvider）。
