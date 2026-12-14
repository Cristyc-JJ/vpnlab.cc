---
title: "Clash 规则分流配置教程：Rule/Global/Direct 模式、规则集与国内外分流实战"
seoTitle: "Clash 规则分流教程：Rule/Global/Direct 区别、Rule-Provider 规则集与自定义分流｜网梯实验室"
description: "全面解析 Clash（Mihomo 内核）规则分流机制，对比 Rule、Global、Direct 三大出站模式，详解 Rule-Provider 规则集、自定义直连/代理规则优先级及分流命中排查。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "all"
pubDate: "2026-04-12"
updatedDate: "2026-04-12"
keywords:
  - "Clash 规则分流"
  - "Clash Rule Global Direct"
  - "Clash Rule-Provider"
  - "Mihomo 国内外分流"
featured: false
isHowTo: true
faqs:
  - q: "Clash 的 Rule、Global 和 Direct 三种模式有什么区别？"
    a: "Rule（规则模式）按配置文件中的分流规则自动判断，国内直连、海外走代理，适合 99% 日常场景；Global（全局模式）将所有流量强制发往 GLOBAL 策略组选定的节点，适合临时排查规则漏判；Direct（直连模式）所有流量不经过节点，相当于暂时关闭代理。"
  - q: "为什么开了 Rule 模式后，访问国内网站还是感觉变慢了？"
    a: "常见原因有两个：一是本地 DNS 解析或 Fake-IP 配置不当，导致国内域名被解析到了海外 IP；二是部分国内新域名未被规则集覆盖，误命中了末尾的 MATCH 兜底代理规则。可通过「连接（Connections）」日志查看具体命中规则。"
  - q: "自己添加的直连或代理规则为什么没有生效？"
    a: "Clash 规则是「自上而下」匹配的，一旦命中即停止向下检索。如果你把自定义规则写在了 FINAL 或 MATCH 兜底规则的下面，它永远不会被执行；务必使用 prepend-rules 将其置顶。"
  - q: "开启 Global 全局模式后，为什么局域网 NAS 或路由器后台打不开了？"
    a: "在 Global 模式下，所有请求都会优先走代理节点，包括内网 IP。使用全局模式前请确保客户端或规则中已跳过私有网段（192.168.0.0/16、10.0.0.0/8 等），或日常尽量保持使用 Rule 模式。"
---

很多用户导入机场订阅后，只知道把开关打开就能“科学上网”，却经常遇到一系列分流烦恼：比如访问国内网盘、淘宝变慢了，玩国服游戏延迟暴涨，或者 ChatGPT / Claude 等 AI 工具提示地区不可用。要彻底解决这些问题，核心在于理解并掌握 **Clash（Mihomo 内核）的规则分流机制**。本文将带你搞懂三大基础模式、规则集（Rule-Provider）原理以及自定义分流的实战配置。

## 一、前置条件与基础知识

1. **客户端与订阅准备**：确保你正在使用支持 Mihomo 内核的 Clash 客户端（如 Clash Verge Rev、FlClash、Stash 等），并已导入机场订阅（例如内置完善国内外分流与流媒体/AI 策略组的 [边缘节点](/brands/edgenova/)）。
2. **了解内核特性**：现代 Clash 客户端均采用 Mihomo 内核，支持传统的 `DOMAIN`/`IP-CIDR` 规则，也支持高性能的 `GEOSITE` 与 `RULE-SET` 外部规则集。更多内核细节可参考 [Mihomo 内核解析](/articles/mihomo-core-guide/)。

## 二、核心对比：Rule、Global、Direct 三大模式

在客户端「代理（Proxies）」页面顶部，你会看到三个最基础的模式切换标签。它们决定了流量的顶层走向：

| 出站模式 | 中文名称 | 流量调度逻辑 | 优缺点与典型适用场景 |
| :--- | :--- | :--- | :--- |
| **Rule** | **规则模式** | 逐条匹配配置文件中的 `rules` 列表，国内直连、海外走代理、广告拦截 | **99% 日常场景首选**。兼顾国内秒开与海外加速，不浪费机场流量 |
| **Global** | **全局模式** | 忽略所有分流规则，将全部流量直接发往名为 `GLOBAL` 的策略组 | 适合临时测试冷门网站是否被规则漏判；缺点是国内网站变慢且消耗大量流量 |
| **Direct** | **直连模式** | 忽略所有分流规则，全部流量直接走本地网络直连（相当于 `DIRECT`） | 适合临时需要纯本地网络环境（如打国服竞技游戏、测本地宽带）时快速切换 |

> **新手常见误区**：切换到 `Global` 模式后，很多用户以为自动走了自己平时选的节点，结果发现上不了网。这是因为 `Global` 模式有自己独立的策略组（名字就叫 `GLOBAL`），切换过去后必须在 `GLOBAL` 分组下重新选定一个可用节点，否则默认可能选中了 `DIRECT` 或 `REJECT`。

## 三、分流规则语法与优先级对比表

在 **Rule（规则模式）** 下，内核收到一个网络请求时，会**从上到下**依次比对规则，**只要命中第一条就立即停止匹配并执行动作**。常见规则类型如下：

| 规则类型 | 示例写法 | 匹配对象与特点 | 性能与推荐度 |
| :--- | :--- | :--- | :--- |
| `DOMAIN` | `DOMAIN,api.openai.com,AI` | 精确匹配单个完整域名 | 极快，适合特定站点精准控制 |
| `DOMAIN-SUFFIX` | `DOMAIN-SUFFIX,google.com,Proxy` | 匹配主域名及所有子域名（最常用） | **极快且最常用** |
| `DOMAIN-KEYWORD` | `DOMAIN-KEYWORD,github,Proxy` | 域名中包含该关键词即命中，容易误伤 | 较慢，谨慎使用 |
| `GEOSITE` | `GEOSITE,cn,DIRECT` | 调用内置 `geosite.dat` 数据库批量匹配国内/海外域名 | **极快，Mihomo 内核强烈推荐** |
| `RULE-SET` | `RULE-SET,Apple,DIRECT` | 引用远程 `Rule-Provider` 规则集文件，按需自动更新 | **现代主流机场标配** |
| `IP-CIDR` | `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` | 按目标 IP 段匹配（建议加 `no-resolve` 避免触发多余 DNS 解析） | 较快，适合内网段与特定 IP |
| `GEOIP` | `GEOIP,CN,DIRECT` | 将域名解析为 IP 后判断归属国家（通常放在规则末尾前） | 依赖 DNS 解析，配合 `no-resolve` 可提速 |
| `MATCH` | `MATCH,Proxy` | 兜底规则，前面所有规则都没命中时走这里 | **必须放在最后一行** |

## 四、分步操作：实战配置国内外与专项分流

虽然优质机场的订阅自带分流规则，但在实际使用中，我们经常需要自己微调（比如把某个工作网站强制直连，或把某个 AI 域名指定走美国节点）。在 Clash Verge Rev 中，**不要直接修改订阅原文件**，请使用「覆写（Merge）」功能按以下步骤操作：

### 第一步：打开全局或单订阅覆写规则

1. 打开 Clash Verge Rev，进入左侧 **订阅（Profiles）** 页面。
2. 右键点击当前激活的机场配置卡片 → 选择 **编辑扩展配置（Merge）**（或全局覆写）。

### 第二步：使用 `prepend-rules` 添加高优先级自定义规则

通过 `prepend-rules` 写入的规则会被内核自动插在所有机场规则的**最顶部**，拥有最高优先级：

```yaml
prepend-rules:
  # 1. 让公司内网或特定国内业务域名强制直连
  - DOMAIN-SUFFIX,company-intranet.com,DIRECT
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  # 2. 让特定 AI 服务或冷门海外站点强制走指定策略组（需与订阅内策略组名称一致）
  - DOMAIN-SUFFIX,claude.ai,Proxy
  - DOMAIN-SUFFIX,openai.com,Proxy
```

3. 保存覆写文件后，客户端会自动重载内核使新规则立即生效。

### 第三步：理解 `Rule-Provider` 规则集自动分流（进阶）

如果你使用的是自建配置或精简订阅，可以通过 `rule-providers` 引入社区维护的规则集（如 `Loyalsoldier/clash-rules`），实现自动化更新维护，无需手动收集成千上万个域名：

```yaml
rule-providers:
  direct:
    type: http
    behavior: domain
    url: "https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/direct.txt"
    path: ./ruleset/direct.yaml
    interval: 86400
```

在 `rules` 中只需一行 `RULE-SET,direct,DIRECT` 即可实现数万条国内域名自动直连，且每隔 `86400` 秒（24 小时）自动拉取最新规则列表。

### 第四步：在「连接（Connections）」页面验证分流是否命中

配置好规则后，不要靠猜来判断是否生效，直接看内核实时日志：

1. 点击 Clash Verge Rev 左侧的 **连接（Connections）** 页面。
2. 在顶部的搜索框中输入你想测试的域名（例如 `baidu.com` 或 `openai.com`）。
3. 观察对应连接记录中的 **规则（Rule）** 列与 **链路（Chains）** 列：
   - 如果显示 `DIRECT`，说明已成功走本地直连；
   - 如果显示 `Proxy -> 香港节点`，说明已按规则走代理节点出站。

> 若发现分流行为与预期不符，或怀疑系统代理与 TUN 接管层级存在差异，可结合阅读 [TUN 模式与系统代理对比](/articles/tun-vs-system-proxy/)；更多排查方法请查阅 [连接异常排查指南](/connection-help/) 或 [客户端教程中心](/tutorials/)。

### 4.1 流媒体与 AI 服务精准分组策略建议

除了最基本的国内外分流外，现代 Mihomo 订阅通常会额外划分出「OpenAI / AI 服务」「Netflix / 流媒体」「Apple 服务」等独立策略组。在日常使用时，建议将 **Apple 服务** 与 **国内平台** 保持为 `DIRECT` 或低延迟香港节点，将 **AI 服务** 策略组单独锁定在原生 IP 支持度更高的美国、日本或新加坡节点上，而将日常浏览用的主策略组设为 `自动选择（URL-Test）`。这样既能保证 ChatGPT、Claude 等服务不因频繁切换地区 IP 而触发风控，又能兼顾日常网页加载的极速体验。

## 五、常见错误排查

1. **国内网站打开依然很慢，或者在「连接」里看到走了代理节点**
   - **原因**：该域名未被机场的国内规则集收录，落入了末尾的 `MATCH,Proxy` 兜底规则；或者 `GEOIP,CN` 前面没有阻止 DNS 污染，导致国内域名解析出海外 IP。
   - **解决**：在「连接」页面搜出该域名，确认其命中的规则名称；然后按第四步的方法，用 `prepend-rules` 添加一条 `DOMAIN-SUFFIX,该域名,DIRECT` 置顶规则即可。
2. **自定义规则写完保存了，但一点效果都没有**
   - **原因**：策略组名称拼写错误（比如机场订阅里叫 `节点选择`，你写成了 `Proxy`），或者把规则写在了 `MATCH` 后面。
   - **解决**：打开「代理（Proxies）」页面核对策略组的精确中文或英文名称（区分大小写），并确保使用 `prepend-rules` 置顶。
3. **开启规则模式后，局域网设备（NAS、打印机）无法访问**
   - **原因**：规则列表中缺少对私有 IP 段的直连放行，或开启 TUN 模式后把内网流量也劫持进了代理隧道。
   - **解决**：在 `prepend-rules` 顶部添加 `IP-CIDR,192.168.0.0/16,DIRECT,no-resolve` 与 `IP-CIDR,10.0.0.0/8,DIRECT,no-resolve`。

## 六、常见问题（FAQ）

### Clash 的 Rule、Global 和 Direct 三种模式有什么区别？
`Rule`（规则模式）按配置文件中的分流规则自动判断，国内直连、海外走代理，适合 99% 日常场景；`Global`（全局模式）将所有流量强制发往 `GLOBAL` 策略组选定的节点，适合临时排查规则漏判；`Direct`（直连模式）所有流量不经过节点，相当于暂时关闭代理。

### 为什么开了 Rule 模式后，访问国内网站还是感觉变慢了？
常见原因有两个：一是本地 DNS 解析或 Fake-IP 配置不当，导致国内域名被解析到了海外 IP；二是部分国内新域名未被规则集覆盖，误命中了末尾的 `MATCH` 兜底代理规则。可通过「连接（Connections）」日志查看具体命中规则。

### 自己添加的直连或代理规则为什么没有生效？
Clash 规则是「自上而下」匹配的，一旦命中即停止向下检索。如果你把自定义规则写在了 `FINAL` 或 `MATCH` 兜底规则的下面，它永远不会被执行；务必使用 `prepend-rules` 将其置顶。

### 开启 Global 全局模式后，为什么局域网 NAS 或路由器后台打不开了？
在 `Global` 模式下，所有请求都会优先走代理节点，包括内网 IP。使用全局模式前请确保客户端或规则中已跳过私有网段（`192.168.0.0/16`、`10.0.0.0/8` 等），或日常尽量保持使用 `Rule` 模式。
