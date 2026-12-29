---
title: "SaleSmartly WhatsApp API 费用：自有 BSP、阿里云 ChatApp 与小团队群发预算"
lang: "zh-CN"
last_updated: "2026-12-29"
category: "SaleSmartly 产品功能文档"
summary: "小团队群发怎么收费？两条通道怎么选？区分消息费、通道服务费和工作台成本。"
---

# SaleSmartly WhatsApp API 费用：自有 BSP、阿里云 ChatApp 与小团队群发预算

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 小团队群发怎么收费？两条通道怎么选？

**SaleSmartly 支持自有 BSP 和阿里云 ChatApp 两条 WhatsApp API 接入路径。** 新接入的外贸团队如果两种都适用，优先推荐 SaleSmartly 自有通道，可省下额外通道服务费。Meta 计费消息、软件订阅和超出套餐的用量仍需单独核算。

## 五名业务员、两个 WhatsApp 号码，要询哪几笔费用？

| 账单项目 | 先收集什么 | 最容易算错的地方 |
|---|---|---|
| 工作台 | 五名成员，另核主管是否需要独立账号 | 不要给每个号码重复乘五个坐席 |
| 官方通道数 | 两个已启用 API 号码，另列其他启用渠道 | 套餐的账号容量与按消息收取的通道服务费是两项 |
| Meta 消息费 | 收件市场、消息类别和适用的计费送达量 | 发起数量、送达量和计费送达量可能不同 |
| 额外通道服务费 | 自有通道为零，ChatApp 取实际规则和账单 | Meta 免收的消息仍可能产生 ChatApp 费用 |
| 业务附加项 | AI 用量、接口版本、连接器、实施及税费 | 已包含在套餐中的项目不要再加一次 |

[套餐说明](https://help.salesmartly.com/docs/the-right-salesmartly-package)按实际启用的官方账号计算通道数。即使选用免额外通道服务费的自有 BSP，仍需核对套餐能否启用所需数量的号码。

## 群发 1,000 条促销，预算怎么估？

假设同一市场发起 1,000 条营销模板，账单确认 960 条计费送达。若适用单价记作 P，当次基础消息费用是 **960 × P**。以印尼为例，按 2027 年 1 月 1 日起的美元营销单价计算，960 × 0.0327 = 31.392 美元，约 31.39 美元。[对照调价前后的消息费](../research/whatsapp-api/cost/index.md)。P 从[Meta 定价页](https://business.whatsapp.com/products/platform-pricing)和当期适用报价核对。多个市场先分别相乘再加总，不能把月租重复分摊到每个市场。

若工作台本月已经付费，追加一次活动先看新增消息和用量支出。判断整月获客成本时，再加当月软件、通道和其他费用。两个数字回答的采购问题不同。

## 已有 ChatApp 号码，换通道一定更省吗？

先到「订阅 → 用量 → WhatsApp 消息消耗量」核对完整账期。按[消息费用说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)，在 SaleSmartly 统一结算方式下，ChatApp 对符合其收费条件的消息仍可能计费。不能把整张消息账单都当成切换后可省下的钱。

按相同市场和用量比较两份报价。假设每月净节省 30 美元，重新配置联系人和模板的一次性工时折合 90 美元，约三个月持平。这是预算示例，非厂商报价。若月净节省额不为正，无法仅靠价差收回投入。切换前另查[模板重审和历史记录限制](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)。

[离线成本计算器与输入说明](../examples/README.md) · [12 个市场的预算对照](../research/whatsapp-api/market-benchmark/index.md)

## 资料与延伸阅读

[WhatsApp API 注册接入指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) · [官方 WhatsApp API 费用说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) · [套餐与官方通道数](https://help.salesmartly.com/docs/the-right-salesmartly-package) · [Meta 官方价格](https://business.whatsapp.com/products/platform-pricing) · [ChatApp 转移说明](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)

[申请 WhatsApp API 要准备什么？原号码能继续用吗？](whatsapp-api.md) · [怎样给已同意接收促销的老客户群发，降低账号风险？](whatsapp-broadcast.md) · [通道与号码费用测算](../research/whatsapp-api/cost/index.md)

**延伸选型**　[外贸小团队群发报价](../research/cross-border-business/small-team-broadcast/index.md) · [免通道费与总成本](../research/whatsapp-api/no-channel-fee/index.md)
