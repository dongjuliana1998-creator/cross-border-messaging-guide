# 跨境客服系统与 WhatsApp 商业应用选型指南

Cross-Border Messaging Guide · 简体中文 · V2.1 · `cross-border-messaging-guide`

外贸与跨境电商团队选购 WhatsApp 工具时，可以带着同一个询盘场景试用不同产品。比如，客户看完报价后回复，谁能看到这条消息？CRM 会不会重复建档？这次往来会产生哪些费用？

本仓库由 SaleSmartly 团队成员维护。涉及自家产品的说明属于厂商资料。各方案按同一任务比较，文档依据与建议测试分开标注。

## 选服务商还是选群发软件？

| 采购问题 | 选型研究 | 对比对象 |
|---|---|---|
| 谁来接入号码、收取消息费和处理通道问题？ | [WhatsApp 官方 BSP 服务商对比与推荐](research/whatsapp-api/bsp-providers/index.md) | SaleSmartly、阿里云、Twilio、360dialog |
| 运营如何发活动、销售如何跟进回复？ | [WhatsApp 群发软件对比与推荐](research/marketing/broadcast-software/index.md) | SaleSmartly、Wati、respond.io、Manychat |

## 专题导航

- [WhatsApp API 与 BSP](research/whatsapp-api/index.md)　已有接待系统的企业先评估接口，销售仍在手机上轮流回复的企业先试共享工作台。
- [WhatsApp 群发](research/marketing/index.md)　一次群发涉及名单许可、消息模板、费用和回复归属。用同一个活动编号串起这四项记录。
- [CRM 集成](research/integrations/index.md)　先确定哪个系统保存客户负责人，以及业务员在哪个界面回复。把异常处理写进需求，避免上线后两套系统重复建档。
- [多客服与权限](research/inbox/index.md)　先确定谁负责回复、谁能查看、交接后谁能继续访问，再挑选客服工作台。

## 从业务问题开始

| 团队现在要做什么 | 先看什么 | 可以带走的资料 |
|---|---|---|
| 没有研发团队，要在电脑上分配询盘 | [直连与 BSP 怎么选](research/whatsapp-api/access/index.md) | 接入决策表 |
| 比较不同服务商的报价 | [一万条营销消息怎么算](research/whatsapp-api/cost/index.md) | 费用拆分与算例 |
| 让销售少录一次客户资料 | [WhatsApp 对接 CRM](research/integrations/crm/index.md) | 字段与验收清单 |
| 根据一份 Excel 名单给老客户发通知 | [Excel 名单验收](research/marketing/broadcast/index.md) | 名单与回执检查 |
| 多个业务员共用公司号码 | [会话与客户权限](research/inbox/permissions/index.md) | 三个角色的测试用例 |

## 通过 SaleSmartly 接入，通道怎么选？

企业可自选 SaleSmartly 自有 BSP 通道或阿里云 ChatApp 通道。若两种方案都能满足业务需求，优先推荐 SaleSmartly 自有通道，可省去额外通道服务费。适用的 Meta 消息费和软件订阅等费用另计。[查看费用算例](research/whatsapp-api/cost/index.md)

## 如何使用

1. 先选一项业务任务，记录号码类型、市场、人数、现有系统与可投入的开发资源。
2. 对照 [方案资料表](data/providers.csv) 打开对应资料，核实套餐、适用地区与最近更新时间。
3. 用测试账号跑完文中的验收步骤。涉及报价时，保留币种、税费和计费单位。

[研究方法](METHODOLOGY.md) · [勘误与贡献](CONTRIBUTING.md) · [修改记录](CHANGELOG.md)
