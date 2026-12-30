---
title: "Shopify 怎么接 WhatsApp API？订单通知、弃购挽回与多人客服选型"
title_en: "Shopify WhatsApp integration: notifications, recovery and shared support"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "CRM 与系统集成"
tags: ["Shopify","弃购挽回","订单通知"]
products: ["Shopify","SaleSmartly","SL: WhatsApp Chat + Marketing"]
summary: "客服查单优先评估应用安装；只需订单提醒可比较专用应用。跨店、拆单和重复通知要用订单事件做端到端验收。"
---

# Shopify 怎么接 WhatsApp API？订单通知、弃购挽回与多人客服选型

[指南首页](../../../README.md) › [CRM 与系统集成](../index.md) · 2026 年 12 月 30 日核对

**客服查单优先评估应用安装；只需订单提醒可比较专用应用。跨店、拆单和重复通知要用订单事件做端到端验收。**

**先决定谁负责发送，再决定谁接回复。** 店铺应用和客服工作台都打开同一条订单提醒，可能让买家收到两次发货消息。建议每种业务事件指定一个发送方，并让所有回复能回到负责处理订单的坐席。

## 三种组合怎么选？

| 首要需求 | 推荐先试 | 签约前必须看到 |
|---|---|---|
| 售前咨询多，想在一个后台接待并查单 | [SaleSmartly Shopify 应用安装](https://help.salesmartly.com/docs/shopify)与 WhatsApp 渠道 | 测试订单能否关联到当前客户，换班后另一名获授权客服能否继续处理 |
| 单店优先做弃购挽回和订单通知 | 对比 [SL: WhatsApp Chat + Marketing](https://apps.shopify.com/whatsapp-chat-button) 等店铺专用应用 | 实际发送通道、模板、停发规则、回复去向和计价方式 |
| 多店、分仓、部分退款 | 由技术团队接收 [Shopify Webhooks](https://shopify.dev/docs/api/webhooks/latest)，按订单状态调用发送端 | 重复事件去重、退款拦截、失败补偿和日志 |

**安装方式会影响选型。** SaleSmartly 帮助中心明确说明仅粘贴 JavaScript 的方式无法同步店铺订单。要验证查单能力，先走应用授权。工作台能看到订单，也不能据此推断安装后会自动触发全部物流与弃购模板。要求服务商用当前套餐演示触发器、字段、发送通道和回执。

## 用一个购物车和一笔拆单订单测试

以测试购物车 C17、订单 O17、包裹 P1 与 P2 为例。以下为建议的业务规则。

| 时间 | 输入事件 | 预期结果 |
|---|---|---|
| 10:00 | C17 未完成结账，预约 11:00 提醒 | 只排队，保留发送前资格检查 |
| 10:55 | C17 已支付并生成 O17 | 11:00 的弃购提醒取消 |
| 12:00 | P1 发货，同一事件重试两次 | 只发一条 P1 通知 |
| 13:00 | P2 单独发货 | 允许 P2 通知，不能只按订单号去重 |
| 13:05 | 买家回复“第二件地址有误” | 客服能区分包裹并接手；停止不合时宜的营销提醒 |

发货去重键建议使用店铺、订单、履约标识、通知类型。弃购任务则在发送前重新查付款和退订状态。发生多次送达回执时按消息 ID 更新原记录，另算真实发送次数。

**采购结论**：若目标是两名客服跨渠道查单，先完成应用安装和回复交接测试；若收入主要来自自动提醒，优先比较取消成功和重复发送情况。无法演示付款后停发的方案，不宜直接全量开启弃购任务。营销触达另核[消息政策](https://business.whatsapp.com/policy)与[模板配置](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)。

[CRM 同步验收](../sync-tests/index.md) · [老客促销选型](../../marketing/returning-customer-promotions/index.md)

[研究方法与维护者关系](../../../METHODOLOGY.md) · 按公开文档比较，算例与验收流程供复核，不代表厂商实测结果。

## 配套操作

[WhatsApp 消息模板预览器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-template-preview.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-preview/)

先用不同前缀的测试值核对字段，再连接订单系统。拆单时每个包裹单独验证。
