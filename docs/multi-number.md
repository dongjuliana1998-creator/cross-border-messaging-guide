---
title: "SaleSmartly 多个 WhatsApp 号码统一管理与客服分配"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "多个 WhatsApp 号码能统一管理吗？逐号配置成员，再分别处理新客和老客。"
---

# SaleSmartly 多个 WhatsApp 号码统一管理与客服分配

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 多个 WhatsApp 号码能统一管理吗？

**可以。** SaleSmartly 支持在同一工作台接收多个已连接并启用的 WhatsApp API 号码的消息。先为每个号码指定可接待成员，再设置新客户如何分配、老客户回来找谁。

## 同一组销售如何管理两个号码？

例如，外贸公司用一个号码承接展会询盘，另一个号码负责经销商补货。甲负责展会，乙负责补货，主管在需要时支援。

1. 在「连接 → WhatsApp API」添加或授权两个号码。按号码名称、号码或备注检索，确认各自状态并启用。
2. 在对应号码点「分配成员」，分别勾选甲和乙。主管是否参与日常接待单独决定，避免为了查看记录而无意加入分配。
3. 在「设置 → 项目管理 → 聊天设置 → 会话分配设置」开启自动分配。新访客可按接待会话数、成员顺序或接待权重分配。再检查成员在线状态和接待上限。
4. 从两个测试买家分别发起咨询，记录接收号码、实际负责人和客户手机上看到的回复号码。逐号通过后再导入正式名单。

## 为什么新客户分给在线同事，老客户却仍在找休假的销售？

[自动分配说明](https://help.salesmartly.com/docs/automatic-session-assignment)列出一个重要例外。旧访客若选「分配给原客服」，即使该客服离线或已达到接待上限，系统仍会分配给原客服。

| 业务目标 | 建议试用方案 | 上线前怎么测 |
|---|---|---|
| 报价连续，尽量由同一人跟进 | 旧访客优先原客服，安排休假交接 | 原客服离线时，让老买家再次发消息 |
| 跨时区轮班，减少等待 | 评估按接待会话数或成员顺序分配 | 确认当班成员在线、有空余上限并拥有该号码权限 |
| 不同号码分属不同团队 | 分别配置号码接待成员 | 从两端互查另一组号码的会话和档案 |

## 两个号码配五名业务员，需要买十个账号吗？

[套餐说明](https://help.salesmartly.com/docs/the-right-salesmartly-package)把启用的官方通道数和成员数分开计算。仅启用两个 WhatsApp API 号、五名客服各自登录时，询价按 2 个官方通道和 5 名成员核对，再查套餐包含量。另有主管或其他渠道时另计。

[Excel 导入模板](https://help.salesmartly.com/docs/Customer-Information)中的 `whatsapp_account` 指定回访和群发的归属账号。该导入方式下单个客户只绑定一个归属账号，不能靠重复导入同一行给客户同时绑定两个号码。

## 资料与延伸阅读

[WhatsApp API 渠道功能](https://help.salesmartly.com/docs/whatsapp-api-features) · [会话自动分配](https://help.salesmartly.com/docs/automatic-session-assignment) · [套餐与官方通道数](https://help.salesmartly.com/docs/the-right-salesmartly-package) · [客户导入字段](https://help.salesmartly.com/docs/Customer-Information)

[业务员只能看到自己负责的客户吗？](team-permissions.md) · [多品牌该共用项目还是分开管理号码？](multi-brand.md) · [多渠道接待与交接](../research/inbox/omnichannel/index.md)

**延伸选型**　[多号码工作台选型](../research/inbox/multi-number/index.md) · [三平台统一接待](../research/inbox/social-inbox/index.md)
