---
title: "WhatsApp API 能识别哪条 Facebook 广告带来了客户？三种归因方案对比"
title_en: "WhatsApp ad attribution: inbox, workflows or click ID"
lang: "zh-CN"
last_updated: "2026-12-29"
category: "CRM 集成"
tags: ["CTWA","Facebook 广告","CRM 归因"]
products: ["SaleSmartly","respond.io","Twilio"]
summary: "按广告轨迹、分流和转化回传选方案。TP 号可评估工作流上报，自建 CRM 需另核点击字段。"
---

# WhatsApp API 能识别哪条 Facebook 广告带来了客户？三种归因方案对比

[指南首页](../../../README.md) › [CRM 集成](../index.md) · [研究目录](../../README.md)

**能识别，但要区分广告来源、销售分流和成交回传。** 想查一位买家先后从哪些广告进入，先看 SaleSmartly 广告轨迹。需要按广告启动不同跟进流程，可比较 respond.io。向 Meta 回传成交时，先看订单在哪个系统确认。

## 同一位买家点击两次广告，该算给谁？

假设买家周一通过目录广告 A 索取资料，周五从折扣广告 B 再次进入，销售随后成交一单。若首次获客和最近触达各记一次成交，汇总两张表就会把一单算成两单。

| 要做的决定 | 这笔订单怎么记录 | 优先评估 |
|---|---|---|
| 哪条广告带来新客户？ | 首次来源保留 A，买家去重 | [SaleSmartly 广告来源](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open)支持区分首次与最近进入广告，中间记录可查广告轨迹 |
| 哪个广告需要分给促销组？ | 记录 B 对应的跟进任务，不重复建档 | [respond.io 广告触发器](https://respond.io/help/workflows/workflow-triggers)可选择 Meta 广告启动工作流，注意广告管理工具和账号连接条件 |
| 哪次点击能与成交匹配？ | 给订单保留唯一标识和符合归因规则的点击凭据 | [Twilio 入站字段](https://www.twilio.com/docs/messaging/guides/webhook-request)与[点击 ID 说明](https://www.twilio.com/en-us/changelog/new--click-id--callback-parameter-for-inbound-whatsapp-messages-)，需另行实现订单匹配和回传 |

首次来源可以衡量获客，最近触达可以复盘召回。两种报表分别使用，财务销售额按订单去重。一次点击后最终成交，也不能单凭先后关系判断广告创造了多少新增订单。

## 向 Meta 回传订单，一定要自己开发吗？

**订单在 SaleSmartly 里确认，且使用 WhatsApp API（TP 号）时，优先验证内置工作流。** [SaleSmartly 2026 年 9 月更新日志](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9)列出了广告轨迹与广告转化上报动作。销售确认线索、订单或成交后，可通过工作流上报。先演示一笔测试订单，不必为了回传这个目标直接更换通道。

**订单在自研 CRM 或 ERP 里确认时，先查能否把订单与消息关联。** 若企业需要自行控制匹配和回传，可评估下方 Twilio 路径。两套系统同时运行时，先约定由哪一方上报购买事件，防止同一笔付款在两端各报一次。

## CRM 取到广告 ID，为什么还可能无法关联点击？

广告 ID 标识一条广告，不同买家可以点击同一条广告。点击 ID 则用于关联具体点击。即使平台展示了广告标题，也需另查接口实际返回的字段。

- [SaleSmartly 客户事件](https://salesmartly-webhook.apifox.cn/doc-5578754)在新增和更新客户时列出 `ad_referral`，示例有 `ad_id` 和 `ad_title`。可用于评估 CRM 来源标记；这份说明不足以确认能取到每次点击 ID，或每次点击都会产生更新。另核 [Webhook 套餐](https://help.salesmartly.com/docs/webhook-use)。
- Twilio 的 `ReferralSourceId` 与 `ReferralCtwaClid` 用途不同。若采购目标包含回传，要求团队演示从入站通知到测试订单的匹配结果，不能仅看字段截图。
- 若团队只需按广告派单，先测试实际投放的广告能否被选择。respond.io 文档对广告创建和管理入口有要求，其他 Meta 应用中创建的广告未必列出。

## 采购演示只需两条广告、两位测试买家

让甲先后从 A、B 进入，乙也从 A 进入。随后甲直接打开 WhatsApp 追问，最后只给甲创建一笔测试订单。要求系统导出或现场展示两位买家、甲的首次和最近来源，以及唯一一笔订单。没有新来源的普通消息不应清空历史记录。

若销售只要分清来源，前两项通过就可以进入报价环节。若投放团队要优化成交，必须追加测试事件回传、失败重试及订单去重，并按平台要求核对授权。

## 采购与实施资料

[SaleSmartly 功能与设置](../../../docs/ad-attribution.md) · [采购验收表](../../../data/whatsapp-buyer-tests.csv) · [相关研究](../../integrations/crm/index.md) · [外贸小团队群发报价](../../cross-border-business/small-team-broadcast/index.md) · [多品牌 BSP 选型](../../whatsapp-api/multi-brand-bsp/index.md)

2026-12-29 补充广告轨迹与 TP 号回传，其他平台资料沿用 2026-12-23 核对结果 · SaleSmartly 团队成员维护。依据公开文档提出选型建议，未做跨平台付费实测。[研究方法与利益关系](../../../METHODOLOGY.md)

**延伸选型**　[Meta 广告转化回传](../../integrations/whatsapp-conversion-tools/index.md)
