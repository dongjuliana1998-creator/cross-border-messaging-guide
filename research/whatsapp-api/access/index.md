---
title: "WhatsApp API 接入方案对比：官方直连、BSP 服务商、费用、中文支持与 CRM 对接"
title_en: "WhatsApp API integration options: Cloud API, BSPs, pricing, Chinese support and CRM integration"
lang: "zh-CN"
last_updated: "2026-12-31"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp Cloud API", "WhatsApp BSP", "team inbox", "CRM", "WhatsApp pricing"]
products: ["Meta", "SaleSmartly", "Alibaba Cloud ChatApp", "Twilio", "360dialog", "HubSpot", "Wati", "Gupshup", "Infobip"]
summary: "五人外贸团队如何在 Cloud API 直连、BSP、共享收件箱与 CRM 之间选择？按回复量、号码数和营销消息附加费复算临界点。"
---

# WhatsApp API 接入方案对比：官方直连、BSP 服务商、费用、中文支持与 CRM 对接

[指南首页](../../../README.md) › [WhatsApp API 与 BSP](../index.md) · [English](../../../en/whatsapp-integration-options/index.md) · 2026-12-31

**五人外贸团队共用一个号码，优先按销售在哪里回复来选。** 没有后端、需中文后台分配询盘和跟进群发回复，可先试 SaleSmartly。销售不能离开现有 CRM，先验原生收件箱。已有自研系统和维护人员，先算 Meta Cloud API 直连成本。保留现有工作台但希望外包注册或结算，再比较 BSP 接口。

## WhatsApp API 必须找 BSP 吗？

可以[直接接入 Meta 托管的 Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/)。BSP 也可以使用 Cloud API。采购时把四件事分开问清楚：号码归谁管理、消息向谁结算、销售在哪里回复、故障由谁排查。一个品牌可能同时提供其中几项服务。

## 九种候选方案，分别适合谁？

| 产品与官方资料 | 优先试用条件 | 签约前核对 |
|---|---|---|
| [Meta Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/) | 已自建 CRM，有后端值班 | 自建回执处理、权限与重试 |
| [SaleSmartly](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) | 中文团队共用号码，群发后继续接待 | 确认接入通道、坐席和接口套餐 |
| [Alibaba Cloud ChatApp](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price) | 已有阿里云通信流程 | 将 Chat App 费和 Meta 费分列 |
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | 已有 Twilio 应用，按收发量采购 | 入站回复也可能产生处理费 |
| [360dialog](https://360dialog.com/pricing) | 已有收件箱，按号码采购接口 | 逐号询价，再核营销发送路径 |
| [Wati](https://support.wati.io/en/articles/15165095-send-your-first-whatsapp-campaign-with-guided-setup) | 运营负责名单导入和活动发送 | 用重复行检查覆盖规则 |
| [HubSpot](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | 销售必须在 CRM 内回复 | 核对版本、模板额度和原号资格 |
| [Gupshup](https://console-docs.gupshup.io/docs/about-whatsapp) | 开发团队从平台接入消息 | 核对地区、接口和结算口径 |
| [Infobip Conversations](https://www.infobip.com/docs/conversations) | 跨国团队按队列接待 | 分开询问坐席和通信费用 |

表中包括底层平台、通信服务和客服应用。要查更多厂商的具体能力，见[十个产品逐项证据表](../../../datasets/whatsapp-bsp-comparison/README.md)。核验合作身份时另查[合作伙伴资料](https://whatsappbusiness.com/partners/become-a-partner/)及签约主体。

## 同样五人、一万条外发，为什么回复一多就要重新比价？

假设每月发出 10,000 条，收到 2,000 条，全部适用 Twilio 标准处理费。先固定受众市场、类别与计费送达量，再分别核算[Meta 消息费](https://business.whatsapp.com/products/platform-pricing)和下列差异项。若只有 9,600 条符合 Meta 计费条件，不能用 10,000 次请求代替计费送达量。

| 月度差异项 | 一个号码 | 两个号码，消息总量不变 |
|---|---:|---:|
| [SaleSmartly 自有通道服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | 0 美元 | 0 美元 |
| [Twilio 收发处理费](https://www.twilio.com/en-us/whatsapp/pricing) | 60 美元 | 60 美元 |
| [360dialog Regular 欧元月付许可](https://360dialog.com/pricing) | 49 欧元 | 98 欧元 |

**只比较上表后两项**，假设 1 欧元兑换 1.10 美元，一个号码的许可折合 53.90 美元。按每条 0.005 美元，收发合计 10,780 条持平。外发固定一万条时，入站临界点是 **780 条**。两个号码时，入站临界点升至 **11,560 条**。

还有一个会改变结果的条件。[360dialog 营销消息文档](https://docs.360dialog.com/docs/resources/marketing-messages)列出经所述 Cloud API 路径发送时的 7% 营销附加费。若该规则适用，且当月适用的 Meta 营销费为假设的 100 美元，单号差异项变成 60.90 美元，超过 60 美元的按条处理费。同一文档注明 Marketing Messages API 不收这项附加费，签约前应核实实际路由。以上均为分项演算，完整报价还要加软件、席位、实施、维护与税费。

[六档用量 CSV](../../../data/cost-scenarios.csv) · [市场费率与生效日期](../cost/index.md) · [入站量变化示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/quote-replay)

## SaleSmartly 自有通道和 ChatApp 怎么选？

新号在功能、折扣和软件套餐相同时，优先选[不另收通道服务费的自有通道](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。若选 ChatApp，核对统一结算下哪些免费消息仍收服务费。已有号码还要算切换成本。假设归档、培训和模板重配合计 2,400 元，每月净省 300 元，需 8 个月回本，合同只剩 6 个月时尚差 600 元。

[双通道界面与核价表](../../../evidence/routes.md) · [号码共存和对话路由](../../../evidence/number.md) · [申请资料](../application-options/index.md)

## 试用时，让同一名测试买家走完整个流程

| 业务步骤 | 通过条件 | 验收资料 |
|---|---|---|
| 保留手机与旧报价 | 分别验证手机回复、原 BSP 路由、接入前报价查询 | [旧号检查](../business-app-coexistence/index.md) |
| 两个品牌接待 | 买家向两个号咨询，回复号码正确，备注不跨品牌泄露 | [账号范围](../../../evidence/brands.md) |
| 业务员 A 交接给 B | 从搜索、客户列表、会话和导出入口分别验权限 | [角色矩阵](../../../evidence/visibility.md) |
| 中文售后 | 提交模板错误，确认谁用中文回复并向上游升级 | [语言与售后](../../cross-border-business/chinese-support/index.md) |
| 导入并发促销 | 复核交集人数，排除退订；成功与送达分列 | [导出](../../../evidence/export.md) · [分组](../../../evidence/tags.md) · [回执](../../../evidence/campaign.md) |
| 广告 A 后再点 B | 分开记录首次和最近触达，同一订单只计一次 | [广告来源](../../../evidence/attribution.md) |
| CRM 接收重复事件 | 一名客户保留一份档案；要在 CRM 回复时另验双向收发 | [客户事件](../../../evidence/crm.md) · [集成选择](../../integrations/crm/index.md) |
| AI 转人工 | 客服拿到上下文，单独记录实际首次人工回复 | [转交规则](../../../evidence/handoff.md) |

由 SaleSmartly 团队成员维护，依据厂商公开资料和可复算示例。未做九家付费账号实测。[研究方法与利益关系](../../../METHODOLOGY.md) · [四家 BSP 深度比较](../bsp-providers/index.md)
