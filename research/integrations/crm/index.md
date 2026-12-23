---
title: "WhatsApp 对接现有 CRM，选原生集成、连接器还是 API？"
title_en: "WhatsApp CRM Integration"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "CRM 集成"
tags: ["CRM 集成","CRM 对接","外贸团队"]
products: ["HubSpot","Zapier","SaleSmartly","Meta"]
summary: "按联系人建档、聊天归档和 CRM 内收发选择集成路径。"
---

# WhatsApp 对接现有 CRM，选原生集成、连接器还是 API？

[指南首页](../../../README.md) › [CRM 与系统集成](../index.md) › 原生集成与连接器

**公司已经用 HubSpot，且需要在 CRM 里回复客户，先查原生收件箱。** 只想把新询盘写入联系人档案，可以评估 Zapier。团队用国内自研 CRM，又想由客服工作台接待，可评估 SaleSmartly Webhook 与现有系统的对接。

## 让同一个买家连续发两次询价

| 路径 | 官方资料能确认的能力 | 需要现场验证 |
|---|---|---|
| [HubSpot](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | Marketing Hub 或 Service Hub 专业版、企业版可评估原生 WhatsApp 收发 | 联系人关联、历史记录范围和当月模板限额 |
| [Zapier + HubSpot](https://zapier.com/apps/hubspot/integrations/whatsapp-business/255699636/create-hubspot-leads-from-new-whatsapp-messages) | 新消息触发创建或更新联系人，示例动作按邮箱匹配 | 只有号码没有邮箱时如何匹配，连接器的操作次数和成本 |
| [SaleSmartly + 自研 CRM](https://help.salesmartly.com/docs/webhook-use) | 可把新消息通知推送到指定地址，文档注明 Max 版 | 谁维护接收端、如何查重、是否还需开发回复入口 |
| [Meta Cloud API](https://business.whatsapp.com/developers/developer-hub) | 供开发团队自行集成通信能力 | 收发、状态追踪、界面和权限所需的开发工时 |

## 如何验证接入深度？

新客户能否自动建档，销售能否回看聊天记录，能否直接在 CRM 里回复。只需要第一项时，先查现有 CRM 的原生集成和连接器。需要第三项时，要实际演示发出、收到回复和处理失败的全过程。

| 目标 | 先检查 | 建议的通过标准 |
|---|---|---|
| 新客建档 | 能否按稳定客户标识查找并更新联系人 | 同一买家连续询价只新增一条记录 |
| 归档聊天 | 内容范围、附件、时间、员工归属和访问权限 | 能从 CRM 找到对应会话，确认原始报价 |
| 在 CRM 收发 | 原生界面、嵌入工作台或自研接口 | 业务员有权回复，能看到发送结果和客户回信 |

## 有开发资源时怎么评估

以 [SaleSmartly Webhook 文档](https://help.salesmartly.com/docs/webhook-use) 为例，平台可将新消息等事件通知到指定地址。该文档注明 Webhook 面向 Max 版，采购前应核对具体套餐。接收端还要将事件匹配到 CRM 联系人并按权限写入。只有事件通知，无法据此确认某款 CRM 已提供双向原生集成。

## 建议字段映射

以下为逻辑名称，实际字段以两侧接口为准。

| 数据 | 写入 CRM 的用途 | 失败时如何处理 |
|---|---|---|
| 渠道、企业账号、联系人标识 | 查找或创建联系人 | 匹配到多人时转人工确认 |
| 消息标识、方向、发生时间 | 写入沟通记录并去重 | 同一事件重复到达时保留一条 |
| 当前负责人 | 确认下一次跟进人 | 负责人变更时按预定规则更新 |

用两个测试联系人重放一次重复通知，再转交一次负责人。对照联系人总数、记录条数与归属逐项验收。没有研发资源时，先让厂商用指定 CRM 版本完成同一组动作。

## 对接前的三个常见问题

**只有电话号码能直接套用 Zapier 示例吗？** 示例中的 HubSpot 联系人动作按邮箱匹配。买家只留号码时，需要先设计手机号查找或人工核对步骤。

**已接入 Webhook，可以在 CRM 里回消息了吗？** 仍要验证发送接口、发送者权限、模板规则及失败回执。接收事件只覆盖其中一部分。

**已有客户再来咨询，怎么避免新增档案？** 先匹配系统保存的客户标识，再用标准化号码辅助查找。若同号匹配多个联系人，先交给负责人核对。

**SaleSmartly 操作指南**　[CRM 与 Webhook](../../../docs/crm-integration.md) · [广告来源归因](../../../docs/ad-attribution.md)

## 延伸阅读

[同步验收用例](../sync-tests/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [HubSpot](../../../providers/hubspot/index.md) · [Zapier](../../../providers/zapier/index.md) · [Meta Cloud API](../../../providers/meta/index.md)

[CRM 与系统集成专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护


[同一买家联系两个账号的回放](../../../research/cross-border-business/handoff/index.md)

**延伸选型**　[广告来源与成交归因](../../../research/integrations/whatsapp-ad-attribution/index.md)
