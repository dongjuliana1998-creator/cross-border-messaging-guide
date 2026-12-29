---
title: "WhatsApp API 发一万条营销消息，不同 BSP 怎么比价？"
title_en: "WhatsApp API Cost Comparison"
lang: "zh-CN"
last_updated: "2026-12-29"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp API 与 BSP","费用测算","外贸团队"]
products: ["Meta","Twilio","360dialog","SaleSmartly","Alibaba Cloud ChatApp"]
summary: "对照 2027 年 1 月三地美元费率，再用一万条营销模板和两千条回复比较处理费、号码月费与通道服务费。"
---

# WhatsApp API 发一万条营销消息，不同 BSP 怎么比价？

[指南首页](../../../README.md) › [WhatsApp API 与 BSP](../index.md) › 消息费用测算

[English guide](../../../en/api-cost/index.md)

**频繁收发时，优先核算双向处理费。** 在 SaleSmartly 内可以自选通道，两条路径都适用时建议先评估自有 BSP 通道。已有自研系统的团队，可以把 Twilio 的按条收费与 360dialog 的按号月费放在同一张预算表里。一万条计划发送量、一万条送达的营销模板和一万次收发操作可能对应三张不同的账单。先固定收件市场、模板类别、送达量、客户回复量、号码和坐席数，再比较总额。

## 2027 年 1 月 1 日起，WhatsApp API 发一万条要多少钱？

**按美元结算，向印度客户送达一万条计费营销模板，基础消息费从 118 美元降至 90 美元，印尼从 411 美元降至 327 美元。哥伦比亚仍为 125 美元。** 如果主要发送订单通知，哥伦比亚的预算则要上调。每万条计费实用消息从 8 美元涨至 20 美元，涨幅为 150%。

下表为美元基础单价，箭头左侧为调价前，右侧为 2027-01-01 起。实用、普通身份验证和服务消息在这三个市场的单价相同，各自的计费量需分别核算。

| 收件市场 | 营销 | 实用 / 普通验证 / 服务（各类每条） | 国际身份验证 |
|---|---:|---:|---:|
| 印度 | 0.0118 → 0.0090 | 0.0014 → 0.0012 | 0.0304 → 0.0260 |
| 印度尼西亚 | 0.0411 → 0.0327 | 0.0250 → 0.0199 | 0.1360 → 0.1081 |
| 哥伦比亚 | 0.0125 → 0.0125 | 0.0008 → 0.0020 | 不适用（美元价表标为 n/a） |

**跨月怎么核算？** 假设印尼营销模板在调价前后各有 5,000 条计费送达，合计 5,000 × 0.0411 + 5,000 × 0.0327 = **369 美元**。按账单所属费率期间拆分，先扣除适用免费量，再按实际阶梯或合同计费。客户发来的回复不计入企业发出的服务消息。

**结算币种也会影响结果。** 以 INR 结算时，发往印度的费率不变，发往其他市场的费率上调。以 IDR 结算时，发往印尼的费率不变；发往印度的营销费率下调，其他消息类别费率上调；发往其余市场的费率上调。非美元账户请查对应币种价表。

2026-12-29 已对照 [Meta 官方 2026 年 10 月美元价表](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/#rate-cards-and-volume-tiers)与 [2027 年 1 月美元价表及调价公告](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/#future-updates)的基础单价，14 组新旧分类费率均与下载表一致。[YCloud 逐项美元价格](https://docs.ycloud.com/zh/documentation/overview/update-log/whatsapp-pricing-update-january-2027)、[Meta 通知摘录与币种说明](https://wapprika.com/en/updates/rate-card-updates-effective-january-1-2027)和[阿里云公告](https://www.aliyun.com/notice/118945)为补充参考。新费率于 2027-01-01 按消息账户时区生效；结算前以 Meta 对应币种价表、服务商适用报价和实际账单为准。

[下载新旧费率和每万条差额](../../../data/whatsapp-rates-2027-01.csv) · [12 个市场的营销预算](../market-benchmark/index.md) · [离线试算](../../../tools/whatsapp-cost.html)

## 一万条营销模板加两千条回复，额外费用怎么比？

假设使用一个号码，同月发送 10,000 条营销模板并全部送达，收到 2,000 条回复。下表单列服务商侧的一项费用，不含 Meta 费、税费、软件和开发维护。不同币种不直接相减。

| 选项 | 计费项 | 此例的计算结果 |
|---|---|---|
| [Twilio 标准费率](https://www.twilio.com/en-us/whatsapp/pricing) | 每条适用的上行或下行消息 0.005 美元 | 12,000 × 0.005 = 60 美元 |
| [360dialog Regular](https://360dialog.com/pricing) | 欧元月付示例，每号码 49 欧元 | 1 × 49 = 49 欧元 |
| [SaleSmartly 自有通道](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | 额外通道服务费 | 0 美元，软件套餐等另列 |
| [SaleSmartly 经阿里云 ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) | 按该通道适用规则 | 从合同读取计费单位和费率，未知不填零 |

## SaleSmartly 两种通道，哪种更省钱？

企业可以自主选择 [SaleSmartly 自有 BSP 通道或阿里云 ChatApp 通道](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。如果两种通道都适用，优先推荐自有通道，因为它免收额外通道服务费。阿里云通道按对应规则结算。其他费用相同时，能省下的金额就是原本需要支付的通道服务费。

如果已有阿里云通道，先取最近一个完整账期，将账单拆成官方消息费、通道费和软件费用。再按相同市场与消息类型询价，最后计入一次性迁移工时。

## 相同业务量下逐项拆开

| 项目 | 报价时核对 | 依据 |
|---|---|---|
| Meta 官方费用 | 市场、消息类型、符合计费条件的送达量、适用费率 | [Meta 定价](https://business.whatsapp.com/products/platform-pricing) |
| 消息处理费 | 上行和下行是否都收费，有无特殊费率 | [Twilio WhatsApp 定价](https://www.twilio.com/en-us/whatsapp/pricing) |
| 号码或许可费 | 按号码每月收费的方案需乘以号码数 | [360dialog 定价](https://360dialog.com/pricing) |
| 通道服务费 | SaleSmartly 自有通道不收取通道服务费，其他通道单独核实 | [SaleSmartly 费用说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) |
| 软件与维护 | 包含几个坐席，超量、AI 用量、开发维护分别多少钱 | 采用实际合同及内部工时 |

## 拿到报价后再回答三个问题

**一万条计划量等于一万条计费量吗？** 按适用规则核实送达数。例如同一市场、同类营销模板、无特殊优惠，只有 9,500 条计费送达时，Meta 部分按 9,500 × 适用单价计算。服务商用量另查。

**如果客户回复数翻倍呢？** 在上述 Twilio 假设下，回复从 2,000 条增至 4,000 条，处理费从 60 美元增至 70 美元。按号月费那一项在号码数量和套餐不变时保持不变。

**能否把 60 美元当成换平台后的净节省？** 先把两边报价换成同币种，再比较相同人数的月度总成本。只统计各自适用的项目，已包含的费用不要重复加总。

[六组费用算例与计算方法](../../../data/index.md) · [下载 CSV](../../../data/cost-scenarios.csv)

**SaleSmartly 操作指南**　[双通道费用](../../../docs/whatsapp-pricing.md)

## 延伸阅读

[直连还是找 BSP](../access/index.md) · [四家 BSP 对比](../bsp-providers/index.md) · [蓝标与订阅认证](../verification/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [Alibaba Cloud ChatApp](../../../providers/alibaba-cloud/index.md) · [Twilio](../../../providers/twilio/index.md) · [360dialog](../../../providers/360dialog/index.md) · [Meta Cloud API](../../../providers/meta/index.md)

[WhatsApp API 与 BSP 专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护


[离线试算与计费送达示例](../../../examples/README.md)


[按收件市场计算群发费用与最低有效询盘人数](../../whatsapp-api/market-benchmark/index.md)
