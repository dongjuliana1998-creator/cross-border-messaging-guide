---
title: "SaleSmartly 接入 WhatsApp API：申请资料、新号码、商业号共存与原 BSP 接入"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "申请 WhatsApp API 要准备什么？原号码能继续用吗？新号、在用 App 和已有 BSP 号码走不同流程。"
---

# SaleSmartly 接入 WhatsApp API：申请资料、新号码、商业号共存与原 BSP 接入

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 申请 WhatsApp API 要准备什么？原号码能继续用吗？

**新号码准备企业资料、品牌显示名称、可授权的 Facebook 账号和能接收验证码的手机号。** 已在使用 WhatsApp Business App 的企业先查商业号共存资格，已有 API 号码则先查原服务商和授权关系。不要为了进入新号流程先删除老账号。

| 号码现状 | 优先查看的入口 | 操作前先问 |
|---|---|---|
| 从未注册 WhatsApp | 注册号码 | 谁能接验证码、管理企业资产和查看费用？ |
| 正在手机上使用 Business App | 商业号共存 | 是否通过 Meta 资格检查？哪些消息和设备可以同步？ |
| 已在其他 BSP 使用 API | 对话路由或第三方授权 | 要保留原服务，还是切换通道与结算？ |

## 要自己开发 Meta Cloud API 吗？

通过 SaleSmartly 工作台接待，不需要先自建收发界面。企业可按[注册指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)选择 SaleSmartly 自有 BSP 或阿里云 ChatApp。两种路径均可用时，建议优先自有通道以省去额外通道服务费。若希望在自研 CRM 内收发，还需另做[接口对接](crm-integration.md)。

## 中国外贸团队首次接入怎么申请？

1. 按[新号注册教程](https://help.salesmartly.com/docs/register-whatsapp-business-api-number-via-whatsapp-cloud-api)准备法定公司名称、公司地址、品牌显示名称和有权配置业务资产的 Facebook 账号。若页面另行要求验证，按提示提交相应材料。
2. 在「集成 → WhatsApp API → 注册号码」选择「使用 SaleSmartly 接入」，登录 Facebook，选择或创建 Meta 业务账号，确认 WhatsApp Business Account（WABA）及其管理权限。WABA 是管理商业消息资产的账号，手机号是客户实际联系的号码。
3. 填写业务账户名称和显示名称，输入新号码，完成验证码验证。审核以 Meta 实际结果为准。通过后按提示同步号码，在渠道页启用，分配测试成员。
4. 用另一部手机发起咨询，确认销售能收到、回复时显示正确号码，并核对消息费用入口。渠道页的「测试消息」适合预览配置，正式启用前再测一次真实收发。

## 保留老号，能否把旧记录一起带过来？

**号码、聊天记录和模板要分开验收。** [共存指南](https://help.salesmartly.com/docs/wa-coexistence)说明，需使用登录该号码的手机完成连接确认。部分消息和关联设备存在同步限制。在手机 App 主动回复也不会延长 API 客户服务窗口。手机能继续聊、工作台却要求用模板时，先核对客户最后一次来信。

[注册总指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)还提供已有 BSP 账号通过对话路由接入的路径。若要从 ChatApp 切换结算，另按[转移说明](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)核实联系人迁移、历史记录和模板重审。先试查一笔历史报价，再试发一条已获批模板；原号码仍可用，不能证明这两项都已迁移。

## 资料与延伸阅读

[WhatsApp API 注册接入指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) · [通过 SaleSmartly 注册新号码](https://help.salesmartly.com/docs/register-whatsapp-business-api-number-via-whatsapp-cloud-api) · [WhatsApp 商业号共存](https://help.salesmartly.com/docs/wa-coexistence) · [WhatsApp API 渠道功能](https://help.salesmartly.com/docs/whatsapp-api-features) · [ChatApp 转移说明](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)

[多个 WhatsApp 号码能统一管理吗？](multi-number.md) · [小团队群发怎么收费？两条通道怎么选？](whatsapp-pricing.md) · [接入方案综合对比](../research/whatsapp-api/access/index.md)

**延伸选型**　[申请资料与接入路径](../research/whatsapp-api/application-options/index.md) · [外贸团队选服务商](../research/cross-border-business/china-export-providers/index.md)
