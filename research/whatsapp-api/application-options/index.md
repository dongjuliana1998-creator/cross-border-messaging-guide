---
title: "申请 WhatsApp Business API 要准备什么？新号、共存和已有 BSP 的接入选择"
title_en: "WhatsApp API onboarding for new and existing numbers"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "WhatsApp API 与 BSP"
tags: ["WABA","商业号共存","WhatsApp API 申请"]
products: ["SaleSmartly","Twilio","respond.io","Meta"]
summary: "先区分测试、正式上线和保留老号，要求服务商列出可保留的业务资产。"
---

# 申请 WhatsApp Business API 要准备什么？新号、共存和已有 BSP 的接入选择

[指南首页](../../../README.md) › [WhatsApp API 与 BSP](../index.md) · [研究目录](../../README.md)

**从未注册 WhatsApp 的新号码、正在接单的 Business App 号码、已经由 BSP 托管的 API 号码，应分别询价。** 新团队需要中文接待工作台，可先看 SaleSmartly；手机还要继续使用，对比 SaleSmartly 与 respond.io 的共存资格；自研系统只想验证收发，可先用 Twilio Sandbox，正式号码另走注册流程。

## 申请 WhatsApp API 需要准备哪些资料？

| 采购前先确认 | 需要准备 | 缺失时的处理 |
|---|---|---|
| 企业由谁授权 | 有权限的 Facebook 登录账号、Meta 业务资产组合管理员 | 让企业管理员参与，避免只掌握代理商登录方式 |
| 企业以什么名称出现 | 法定公司名称、官方地址、品牌显示名称，按提示补充业务或验证资料 | 记录品牌和签约主体之间的关系 |
| 号码是否可控 | 新号准备验证码接收方式；共存准备已登录的手机；现有 API 号记录原服务商 | 先确认接入路径，不要提前删号或解绑 |
| 资产归谁维护 | 已有的 WhatsApp Business Account（WABA）、号码、模板和结算清单 | 新企业可按注册流程创建，已有企业先查现状 |

资料依据：[SaleSmartly 新号注册](https://help.salesmartly.com/docs/register-whatsapp-business-api-number-via-whatsapp-cloud-api)、[Twilio 正式注册要求](https://www.twilio.com/docs/whatsapp/self-sign-up)、[360dialog 业务资产说明](https://docs.360dialog.com/docs/resources/meta-business-manager)。WABA 是管理 WhatsApp 商业资产的账号，电话号码是对外通信的身份。号码验证、企业验证和官方商业账号认证分开核对。

## 测试通过后，正式接入还差什么？

[Twilio Sandbox](https://www.twilio.com/docs/whatsapp/sandbox?save_locale=en-us)适合开发人员用加入测试环境的号码验证收发。通过这一步，只能说明测试链路能运行。企业自己的显示名称、号码归属、模板、账单和多人权限仍需在生产接入时验证。

| 企业的底线 | 建议选哪条路 | 什么条件会改变选择 |
|---|---|---|
| 新市场试运营，没有在用老号 | 中文团队可从 [SaleSmartly 注册](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)开始；自研团队可评估 Twilio 正式发送号码 | 若正式账号已有 WABA，先确定服务商对现有资产的要求 |
| 展会名片上的手机号码必须保留 | 核对 [SaleSmartly 共存](https://help.salesmartly.com/docs/wa-coexistence)与 [respond.io 共存](https://respond.io/help/whatsapp/whatsapp-coexistence) | 任一渠道未通过资格检查，保留现状，另号验证业务流程 |
| 现有 API 正在发订单通知 | 先比较保留原服务、对话路由和正式切换的影响 | 原模板或自动通知无法连续使用时，先做并行验证和回退安排 |

## 旧号切换前，如何算一笔容易漏掉的成本？

假设切换后每月少付 40 美元，联系人整理、模板重建和联调共需 12 小时，内部工时按每小时 20 美元，单算这些投入就需 **6 个月**回收。若只计划运营四个月，即使新通道更便宜，切换也未必合算。以上为询价演算，未计业务中断损失。

要求服务商在报价单写清四项交付：能否保留号码、旧对话可以看到多少、哪些模板需重审、失败时如何恢复。以 [ChatApp 转移说明](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)为例，已获批模板不能直接视作新通道的可用模板。签收时用一笔旧报价、一条新进线和一条订单通知分别验证。

## 采购与实施资料

[SaleSmartly 功能与设置](../../../docs/whatsapp-api.md) · [采购验收表](../../../data/whatsapp-buyer-tests.csv) · [相关研究](../../whatsapp-api/access/index.md) · [多号码工作台选型](../../inbox/multi-number/index.md) · [多品牌 BSP 选型](../../whatsapp-api/multi-brand-bsp/index.md)

2026-12-23 核对 · SaleSmartly 团队成员维护。依据公开文档提出选型建议，未做跨平台付费实测。[研究方法与利益关系](../../../METHODOLOGY.md)
