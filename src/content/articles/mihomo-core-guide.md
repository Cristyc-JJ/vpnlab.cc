---
title: "Mihomo 内核配置教程：原 Clash Meta 机制解析、DNS 分流与规则集实战"
seoTitle: "Mihomo 内核配置教程：Fake-IP vs Redir-Host、DNS 防泄漏与 Rule-Providers｜网梯实验室"
description: "深入解析 Mihomo（原 Clash.Meta）核心运行机制，对比 Fake-IP 与 Redir-Host 两种 DNS 模式差异，提供可直接复用的规则集与分流配置模板。"
category: "tutorial"
categoryLabel: "客户端教程"
platform: "all"
pubDate: "2026-04-10"
updatedDate: "2026-04-10"
keywords:
  - "Mihomo 内核"
  - "Clash Meta 配置"
  - "Fake-IP Redir-Host"
  - "rule-providers 规则集"
featured: true
isHowTo: true
faqs:
  - q: "Mihomo 和 Clash.Meta 是同一个内核吗？"
    a: "是的。原 Clash.Meta 项目在原仓库归档后更名为 Mihomo 继续迭代，目前 Clash Verge Rev、FlClash、Clash Nyanpasu 等主流客户端均默认内置该内核。"
  - q: "Fake-IP 和 Redir-Host 应该选哪一个？"
    a: "日常桌面端与移动端推荐 Fake-IP，响应更快且无需等待远端 DNS 解析；若需要和内网 NAS、局域网设备或特殊企业 VPN 共存，建议改用 Redir-Host 避免保留 IP 段冲突。"
  - q: "为什么配置了 rule-providers 却不生效？"
    a: "常见原因包括 behavior 类型写错（domain/ipcidr/classical 必须与规则文件格式匹配）、或代理组名称拼写与 proxies/proxy-groups 不一致导致内核回退。"
---

Mihomo（原 Clash.Meta）是目前跨平台代理生态中最核心的开源内核，支撑着 Clash Verge Rev、FlClash、Mihomo Party 等主流客户端。理解它的内核机制、DNS 解析链路以及 `rule-providers` 规则集写法，能让你彻底告别“节点正常但网页打不开”或“国内流量误走代理”的问题。

## 一、Mihomo 内核核心机制概览

相比早期原版 Clash，Mihomo 在协议栈与分流引擎上做了大量现代化的增强：

- **全协议原生支持**：原生支持 `VLESS`（含 Reality）、`Hysteria2`、`TUIC v5`、`AnyTLS` 等低延迟抗干扰协议，不再依赖外部插件。
- **GeoSite / GeoIP 数据库集成**：内置 `geosite.dat` 与 `geoip.dat`（或体积更小的 `.mrs` 二进制规则集），大幅降低内存占用并加快启动匹配速度。
- **Sniffer 域名嗅探**：在 TUN 模式下，即使客户端只拿到目标 IP 发起连接，Mihomo 也能通过 TLS ClientHello / HTTP Host 嗅探还原真实域名，从而精准命中域名规则。

## 二、DNS 模式对比：Fake-IP vs Redir-Host

DNS 解析往往是代理配置中最容易出故障的环节。Mihomo 提供两种核心 `enhanced-mode`：

| 对比项 | `fake-ip`（推荐默认） | `redir-host` |
| :--- | :--- | :--- |
| 工作原理 | 立即向系统返回 `198.18.0.0/16` 虚拟 IP，内核拿到流量后再按域名异步匹配规则 | 先向本地/上游 DNS 查询真实 IP，再根据 IP 或域名执行分流 |
| 首包延迟 | 极低（几乎零 DNS 等待时间） | 略高（需等待 DNS 解析返回） |
| 防 DNS 泄漏 | 极强，本地不直接暴露海外真实解析 | 需配合 `nameserver-policy` 精细分流 |
| 局域网/游戏兼容性 | 部分老旧软件或内网工具可能误判 `198.18.x.x` | 极佳，适合 NAS、Tailscale/ZeroTier 共存 |

### 2.1 推荐的 Mihomo DNS 配置片段

下面是一份兼顾国内直连速度与海外防污染的 `dns` 基础模板（适合通过覆写合并到 [边缘节点](/brands/edgenova/) 等机场订阅中）：

```yaml
dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  fake-ip-filter:
    - "+.lan"
    - "+.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
```

**关键参数说明**：
1. `default-nameserver` 必须填纯 IP（如阿里 `223.5.5.5`），专门用于解析下方 `https://` DoH 域名的 IP，防止“先有鸡还是先有蛋”的死锁。
2. `fake-ip-filter` 用来把局域网、NTP 时间同步与 STUN 打洞域名排除在 Fake-IP 之外，避免视频通话或系统校时异常。

## 三、规则集（rule-providers）与 `.mrs` 高效写法

早期 Clash 配置文件动辄上万行 `rules`，加载慢且难以维护。Mihomo 推荐使用 `rule-providers` 外部规则集，尤其是最新的 `format: mrs`（Mihomo Rule Set）二进制格式：

```yaml
rule-providers:
  cn_domain:
    type: http
    behavior: domain
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs"
    path: ./ruleset/cn_domain.mrs
    interval: 86400

  cn_ip:
    type: http
    behavior: ipcidr
    format: mrs
    url: "https://testingcf.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs"
    path: ./ruleset/cn_ip.mrs
    interval: 86400

rules:
  - RULE-SET,cn_domain,DIRECT
  - RULE-SET,cn_ip,DIRECT,no-resolve
  - MATCH,Proxy
```

**注意 `no-resolve` 的作用**：对纯 IP 类规则（如 `GEOIP` 或 `ipcidr` 规则集）加上 `no-resolve`，可以避免内核在匹配规则前对未知域名强行发起本地 DNS 解析，从而彻底杜绝 DNS 泄漏。

## 四、常见报错与排查

- **启动报错 `invalid dns config: default-nameserver must be ip`**：你在 `default-nameserver` 中填写了 DoH URL 或域名，请改为 `223.5.5.5` 等纯 IP 地址。
- **TUN 模式下 Tailscale / ZeroTier 内网无法互通**：将它们的虚拟网段域名或 CIDR 加入 `fake-ip-filter` 与 `tun.route-exclude-address` 中，或直接改用 `redir-host` 模式。
- **部分国内 App 提示无网络**：检查 `sniffer` 是否误劫持了纯 IP 直连流量，或将对应域名加入 `sniffer.skip-domain` 列表。
- 想了解不同客户端如何加载 Mihomo 配置？可前往 [客户端教程中心](/tutorials/) 查看 Clash Verge Rev 与 FlClash 实操，或到 [网络知识库](/knowledge/) 深入学习分流原理。

## 五、常见问题（FAQ）

### Mihomo 和 Clash.Meta 是同一个内核吗？
是的。原 Clash.Meta 项目在原仓库归档后更名为 Mihomo 继续迭代，目前 Clash Verge Rev、FlClash、Clash Nyanpasu 等主流客户端均默认内置该内核。

### Fake-IP 和 Redir-Host 应该选哪一个？
日常桌面端与移动端推荐 Fake-IP，响应更快且无需等待远端 DNS 解析；若需要和内网 NAS、局域网设备或特殊企业 VPN 共存，建议改用 Redir-Host 避免保留 IP 段冲突。

### 为什么配置了 rule-providers 却不生效？
常见原因包括 `behavior` 类型写错（`domain`/`ipcidr`/`classical` 必须与规则文件格式匹配）、或代理组名称拼写与 `proxies`/`proxy-groups` 不一致导致内核回退。
