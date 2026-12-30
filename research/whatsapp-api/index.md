---
title: "接入 WhatsApp API，先选通道还是先选工作台？"
title_en: "WhatsApp API and BSP"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp API 与 BSP","选型指南"]
products: ["Meta","SaleSmartly","Twilio","360dialog","HubSpot","Alibaba Cloud ChatApp","respond.io"]
summary: "已有接待系统的企业先评估接口，销售仍在手机上轮流回复的企业先试共享工作台。"
---

# 接入 WhatsApp API，先选通道还是先选工作台？

[指南首页](../../README.md) › WhatsApp API 与 BSP · [全部专题](../README.md)

已有接待系统的企业先评估接口，销售仍在手机上轮流回复的企业先试共享工作台。

| 现状 | 采购前先做的事 | 判断依据 |
|---|---|---|
| 只有 Business App 号码 | 核对共存资格与历史消息范围 | [号码接入说明](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) |
| 已有 CRM 与开发团队 | 演示接收回复和发送状态更新 | [开发者入口](https://business.whatsapp.com/developers/developer-hub) |
| 已经有 BSP，想换客服系统 | 分开确认号码授权、账单和历史记录 | [已有通道接入](https://www.salesmartly.com/blog/docs/whatsapp-bsp-provider-verification) |

选择 SaleSmartly 时可自选自有 BSP 或阿里云 ChatApp。两者都适用时优先考虑自有通道，省去[额外通道服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。下一步按相同的收发量和号码数比较月总价。

## 本专题的阅读顺序

| 顺序 | 独立研究 | 读完可以判断什么 |
|---:|---|---|
| 1 | [直连还是找 BSP](access/index.md) | 依据现有接待界面、研发投入和号码现状选择 WhatsApp 接入方式。 |
| 2 | [四家 BSP 对比](bsp-providers/index.md) | 按团队已有系统、号码数量和收发量，比较四家服务商的接入方式、结算与后续支持。 |
| 3 | [消息费用测算](cost/index.md) | 用一万条营销模板和两千条回复比较处理费、号码月费与通道服务费。 |
| 4 | [蓝标与订阅认证](verification/index.md) | 选择服务商前，先确认要办理的是号码的官方商业账号认证、App 里的付费订阅，还是企业资料验证。三者的办理入口、收费依据和审核结果不同。 |
| 5 | [12 个市场的群发预算](market-benchmark/index.md) | 按单条有效询盘 3、5、10 美元的目标，倒推各市场的最低询盘人数。 |

[WhatsApp BSP 费用数据表](../../data/whatsapp-bsp-pricing.csv) · [产品目录](../../providers/index.md) · [研究方法](../../METHODOLOGY.md)

## 商业选型研究

- [哪些 WhatsApp API 服务商不额外收取通道费？四种报价与换通道成本](no-channel-fee/index.md) 拆开按条、按号和工作台报价，算出免通道费方案在合同期内可接受的月费差。
- [申请 WhatsApp Business API 要准备什么？新号、共存和已有 BSP 的接入选择](application-options/index.md) 先区分测试、正式上线和保留老号，要求服务商列出可保留的业务资产。
- [多品牌企业选哪家 WhatsApp BSP？号码归属、客户隔离与退出成本对比](multi-brand-bsp/index.md) 按品牌主体划分 WABA、接待权限和结算责任，用撤出一个品牌检验独立性。

[WhatsApp 群发](../marketing/index.md) · [跨境客服与多人协作](../inbox/index.md) · [CRM 与系统集成](../integrations/index.md) · [AI 客服与自动回复](../ai/index.md)

## 实施与验收

- [没有技术团队，WhatsApp API 怎么接？六条实施路径与交付清单](no-code-onboarding/index.md) 销售需要共用收件箱时先试 SaleSmartly；必须在原 CRM 回复时先验原生渠道。用一次负责人缺席的演练判断上线后谁能维护。
- [WhatsApp BSP 能代办企业验证吗？申请资料、授权和验收责任对照](bsp-verification-scope/index.md) 优先选择能让企业管理员自行查看资产、验证状态和失败原因的服务商。资料辅导、号码验证、企业验证和显示名称审核分别验收。
- [WhatsApp Business 手机端与 API 同号共存，哪些服务商值得选？](business-app-coexistence/index.md) 保留手机收发、导入历史和继续使用关联设备是三项不同要求。先选一部非关键业务手机验证共存与退出，再决定是否扩大。
