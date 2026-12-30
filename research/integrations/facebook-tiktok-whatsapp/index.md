---
title: "Facebook 和 TikTok 广告导到同一个 WhatsApp 号码，如何区分客户来源？"
title_en: "Facebook and TikTok ads to one WhatsApp number: attribution tests"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "CRM 与系统集成"
tags: ["CTWA","TikTok","Facebook"]
products: ["Meta","TikTok","SaleSmartly"]
summary: "双渠道投放优先试能分别绑定广告来源并显示广告标识的工作台。来源缺失单列未知，用同一买家跨平台二次进线测试归因。"
---

# Facebook 和 TikTok 广告导到同一个 WhatsApp 号码，如何区分客户来源？

[指南首页](../../../README.md) › [CRM 与系统集成](../index.md) · 2026 年 12 月 30 日核对

**双渠道投放优先试能分别绑定广告来源并显示广告标识的工作台。来源缺失单列未知，用同一买家跨平台二次进线测试归因。**

**同一个接待号码可以承接不同渠道，但号码本身无法识别广告。** 对同时投 Facebook 与 TikTok 的外贸团队，建议先用 SaleSmartly 做两条广告和一条普通链接的对照验收。若还要在 CRM 按订单结算渠道佣金，必须另验导出或接口能否提供相同标识。

## 两个平台要分别配置什么？

| 入口 | 核查路径 | 应留下的证据 |
|---|---|---|
| Facebook 点击进入 WhatsApp | 用实际上线广告发起消息，检查工作台广告卡片；自行接 API 时对照 [Meta 消息回调](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages) | 广告平台、来源标识、消息 ID、首次来信时间；保留可用的 referral 原始字段 |
| TikTok 即时通讯广告 | 按 [SaleSmartly TikTok 广告接入指南](https://help.salesmartly.com/docs/tiktok-ad/open)授权 TikTok for Business，关联接待 WhatsApp 账号，广告组选择 WhatsApp、对应消息事件集和含国家码的同一号码 | 从广告按钮首次咨询时检查会话提示、广告名称及 ID。教程注明协议号不适用 |
| 普通短链接或直接搜索 | 使用不同入口的预填短语做辅助识别 | 记录客户实际发送内容，预填词可被改写，不与平台广告 ID 等同 |

[SaleSmartly 广告来源说明](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07)区分首次与最近进入广告。TikTok 授权后的工作台信息和 Meta 回调是两条证据路径，不应要求一个 JSON 字段同时解释两个平台。

## 一笔订单如何避免重复分给两个渠道？

建议用授权测试联系人执行以下四次操作，表中是验收期望，未冒充实投结果。

| 操作 | 记录规则 | 不通过时查什么 |
|---|---|---|
| 买家甲从 Facebook 广告 F1 咨询 | 首次 F1、最近 F1 | 是否真的发送了首条消息 |
| 甲从 TikTok 广告 T2 再次进入 | 保留 F1，另存 T2 事件；检查是否能匹配同一联系人 | 事件集、关联号码、联系人合并规则 |
| 甲直接回访并下单 O7 | 直接访问另记，首次获客报表归 F1；按最近广告口径可归 T2 | 两份报表不能相加，订单表仅一笔 O7 |
| 买家乙从普通链接进入且无标识 | 标记未知或声明来源 | 无字段不能直接判自然流量 |

在报表中使用“平台 + 广告 ID”作为广告键，“店铺 + 订单 ID”作为成交键。若系统只能看到最近的广告，签约前确认能否把首次记录写回 CRM；不能保留两次触达时，不建议直接用它核算渠道佣金。

[同平台多次触达](../whatsapp-ad-attribution/index.md) · [成交事件回传](../whatsapp-conversion-tools/index.md)

[研究方法与维护者关系](../../../METHODOLOGY.md) · 按公开文档比较，算例与验收流程供复核，不代表厂商实测结果。

## 配套操作

[WhatsApp Webhook 可视化解析器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-webhook-parser.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-webhook-parser/)

先按消息 ID 区分事件，再查入站消息 referral。普通后续消息可能不带来源。

[English · WhatsApp ad attribution: Facebook and TikTok leads on one number](../../../en/whatsapp-ad-attribution/index.md)
