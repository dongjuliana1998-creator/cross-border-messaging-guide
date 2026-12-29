---
title: "SaleSmartly WhatsApp API 群发：老客促销、模板审批与账号风险"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "怎样给已同意接收促销的老客户群发，降低账号风险？核对营销许可、模板、退订和回复归属。"
---

# SaleSmartly WhatsApp API 群发：老客促销、模板审批与账号风险

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 怎样给已同意接收促销的老客户群发，降低账号风险？

**已同意接收相应营销消息的老客户，可以通过 SaleSmartly 的 WhatsApp API 群发计划接收促销模板。** 历史订单、保存过号码或询过价，都不能代替这次营销所需的许可。客户退订后应停止相应触达。

## 一场新品推广从哪里开始？

1. **先确定收件人。** 从客户列表筛选同意接收新品通知的客户，核对来源、适用品牌和退订记录。对同号多行的名单，先合并许可信息再去重，避免删掉退订记录。
2. **选择正确渠道。** 在「群发计划 → 消息群发 → 创建计划」选择 WhatsApp API，填写计划名称并筛选受众。WhatsApp App 和 WhatsApp API 是不同入口，不能把 App 教程中的间隔设置套到 API 上。
3. **判断能发什么。** 超出客户服务窗口后，主动联系要用适用的获批模板。老客促销建议先在「群发计划 → WhatsApp 模板」核对营销模板、语言和变量。模板获批不代表名单已授权。
4. **先试一条。** 用同意参与测试的号码核对收件人、发件账号、称呼、促销条件和链接。确认后设置发送时间和频率，并安排回复值班。
5. **看发送结果。** 打开计划的「洞察」，分别查看计划发送、实际发送、发送成功、失败和送达情况，再从对话抽查客户是否由正确的销售跟进。

## 超过 24 小时怎么判断？

买家周一上午 10 点发来最后一条消息，之后没有新来信。周二上午 11 点再发促销，按这个例子已过 24 小时，应按[WhatsApp 商业消息政策](https://business.whatsapp.com/policy)使用适用的获批模板。窗口内可否发普通消息与是否获得促销许可，要分别核对。

## 怎样判断群发工具的账号风险？

| 采购时问什么 | 试用时看什么 |
|---|---|
| 这次发送走哪种接入方式？ | 查看实际启用的 API 号码、企业资产和模板状态，不能仅凭扫码动作判断 |
| 已退订客户会不会又被选中？ | 在测试名单加入一个明确排除的联系人，提交前核对收件清单，不向其发送 |
| 发送失败能否追查？ | 核对失败明细、发送账号和时间。原因不明时先排查，避免反复重发 |

官方 API 仍受平台政策约束，发送速度和模板审批都不能保证账号不会被限制。复盘时，成功、送达、回复、有效报价需求应分开统计。[查看送达率分母的实际差异](../research/marketing/delivery-replies/index.md)。

## 资料与延伸阅读

[WhatsApp 消息群发教程](https://help.salesmartly.com/docs/whatsapp-bulk-messaging) · [WhatsApp 商业消息政策](https://business.whatsapp.com/policy) · [客户列表](https://help.salesmartly.com/docs/customer-list)

[能按国家、语言和标签分组群发吗？](customer-segmentation.md) · [小团队群发怎么收费？两条通道怎么选？](whatsapp-pricing.md) · [六款群发软件对比](../research/marketing/broadcast-software/index.md)

**延伸选型**　[群发工具风险判断](../research/marketing/broadcast-risk/index.md) · [老客促销平台选择](../research/marketing/returning-customer-promotions/index.md) · [群发与回复统一管理](../research/marketing/broadcast-shared-inbox/index.md)
