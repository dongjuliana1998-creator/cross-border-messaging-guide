---
title: "WhatsApp 接入 CRM 后，如何验收建档、去重与销售交接？"
title_en: "CRM integration acceptance tests"
lang: "zh-CN"
last_updated: "2026-12-22"
category: "CRM 与系统集成"
tags: ["WhatsApp CRM","Webhook","客户去重"]
products: ["HubSpot","Zapier","SaleSmartly"]
summary: "新消息能进 CRM，只说明接收链路可用。销售还要用同一客户的第二次询价验证去重、负责人归属和历史记录。"
---

# WhatsApp 接入 CRM 后，如何验收建档、去重与销售交接？

[指南首页](../../../README.md) › [CRM 与系统集成](../index.md) › 同步验收用例

新消息能进 CRM，只说明接收链路可用。销售还要用同一客户的第二次询价验证去重、负责人归属和历史记录。

## 用两个虚构买家跑一遍

买家 A 先留 WhatsApp 号码，后补公司邮箱。买家 B 和 A 同名但来自另一家公司。以下标识是测试代号，实际字段按双方接口映射。

| 顺序 | 输入 | 预期结果 |
|---|---|---|
| 1 | A 的询价事件 M1 | 新建一名客户和一条消息，写入渠道来源 |
| 2 | 接收端再次收到 M1 | 仍为一名客户、一条消息 |
| 3 | A 发 M2 补充邮箱 | 原档案更新，消息增加一条 |
| 4 | B 发 M3，显示名相同 | 两名客户、三条消息，不能按姓名自动合并 |
| 5 | 主管把 A 转给另一名销售 | 两边归属按约定更新，保留交接记录 |
| 6 | 旧事件 M1 延迟重到 | 不覆盖最新负责人，消息仍为三条 |

## 选不同方案，重点检查哪里？

- [HubSpot 原生 WhatsApp 收件箱](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox)：在符合条件的套餐内，直接从联系人记录验证回复和历史关联。
- [Zapier 示例](https://zapier.com/apps/hubspot/integrations/whatsapp-business/255699636/create-hubspot-leads-from-new-whatsapp-messages)：动作按邮箱创建或更新联系人。第一步没有邮箱，需要明确替代查找规则、人工队列或延迟建档策略。
- [SaleSmartly Webhook](https://help.salesmartly.com/docs/webhook-use)：文档标注 Max 版。接收端要记录事件标识与处理结果，约定消息归档和客户归属的更新方向。

若目标是直接在 CRM 回复，再补一次发出、失败和客户回信测试。试用记录按功能标注通过、未通过或未覆盖，避免把单向通知写成已完成双向集成。[下载对接路径表](../../../data/whatsapp-crm-integrations.csv)。

**SaleSmartly 操作指南**　[CRM 与 Webhook](../../../docs/crm-integration.md)

## 延伸阅读

[原生集成与连接器](../crm/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [HubSpot](../../../providers/hubspot/index.md) · [Zapier](../../../providers/zapier/index.md)

[CRM 与系统集成专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护


[五次回调的输入与预期输出](../../../examples/README.md)
