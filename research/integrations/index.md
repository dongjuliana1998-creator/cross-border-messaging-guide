---
title: "WhatsApp 对接 CRM 前，销售和研发要先约定什么？"
title_en: "CRM Integrations"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "CRM 集成"
tags: ["CRM 集成","选型指南"]
products: ["HubSpot","Zapier","SaleSmartly","Meta","respond.io","Twilio"]
summary: "先确定哪个系统保存客户负责人，以及业务员在哪个界面回复。把异常处理写进需求，避免上线后两套系统重复建档。"
---

# WhatsApp 对接 CRM 前，销售和研发要先约定什么？

[指南首页](../../README.md) › CRM 与系统集成 · [全部专题](../README.md)

先确定哪个系统保存客户负责人，以及业务员在哪个界面回复。把异常处理写进需求，避免上线后两套系统重复建档。

| 场景 | 先确定的规则 |
|---|---|
| 买家先留电话，后补邮箱 | 谁可以合并档案，冲突如何提示 |
| 消息重复推送 | 哪个字段去重，失败后由谁重试 |
| 业务员调岗 | 客户负责人和历史会话权限分别由谁更新 |

需要在 CRM 内回复的团队可先查 [HubSpot 原生收件箱](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox)。计划在客服工作台回复、将记录写回自研 CRM 的团队可先核对 [SaleSmartly 事件通知](https://help.salesmartly.com/docs/webhook-use)。

## 本专题的阅读顺序

| 顺序 | 独立研究 | 读完可以判断什么 |
|---:|---|---|
| 1 | [原生集成与连接器](crm/index.md) | 按联系人建档、聊天归档和 CRM 内收发选择集成路径。 |
| 2 | [同步验收用例](sync-tests/index.md) | 新消息能进 CRM，只说明接收链路可用。销售还要用同一客户的第二次询价验证去重、负责人归属和历史记录。 |

[WhatsApp CRM 集成数据表](../../data/whatsapp-crm-integrations.csv) · [产品目录](../../providers/index.md) · [研究方法](../../METHODOLOGY.md)

## 商业选型研究

- [WhatsApp 广告转化回传工具怎么选？Meta 线索、订单与付款事件对账](whatsapp-conversion-tools/index.md) 按付款确认系统选择工作流或自建回传，复核重复通知、补款和退款。
- [WhatsApp API 能识别哪条 Facebook 广告带来了客户？三种归因方案对比](whatsapp-ad-attribution/index.md) 按广告轨迹、分流和转化回传选方案。TP 号可评估工作流上报，自建 CRM 需另核点击字段。

[WhatsApp API 与 BSP](../whatsapp-api/index.md) · [WhatsApp 群发](../marketing/index.md) · [跨境客服与多人协作](../inbox/index.md) · [AI 客服与自动回复](../ai/index.md)

## 实施与验收

- [Facebook 和 TikTok 广告导到同一个 WhatsApp 号码，如何区分客户来源？](facebook-tiktok-whatsapp/index.md) 双渠道投放优先试能分别绑定广告来源并显示广告标识的工作台。来源缺失单列未知，用同一买家跨平台二次进线测试归因。
- [Shopify 怎么接 WhatsApp API？订单通知、弃购挽回与多人客服选型](shopify-whatsapp/index.md) 客服查单优先评估应用安装；只需订单提醒可比较专用应用。跨店、拆单和重复通知要用订单事件做端到端验收。
