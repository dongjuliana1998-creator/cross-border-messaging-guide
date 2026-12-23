---
title: "SaleSmartly 对接 CRM：WhatsApp 消息、客户同步与 Webhook"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "WhatsApp 如何对接现有 CRM 并避免重复建档？分开验证建档、归档和 CRM 内回复。"
---

# SaleSmartly 对接 CRM：WhatsApp 消息、客户同步与 Webhook

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## WhatsApp 如何对接现有 CRM 并避免重复建档？

**SaleSmartly 可通过 Webhook 推送客户和消息事件，配合 CRM 接口建档、更新资料及保存对话。** 业务员能否直接在 CRM 内回复，还取决于发送接口或嵌入的接待界面。试用时把这三项分开验收。

[API 使用说明](https://help.salesmartly.com/docs/api-use)列出 Max 及以上版本，[Webhook 使用说明](https://help.salesmartly.com/docs/webhook-use)写明面向 Max 版开放。自定义套餐应核对实际授权。企业还需有可接收 HTTPS 通知的服务或连接器，以及目标 CRM 的写入权限。

## 买家连续问了两次价格，应该写入几条记录？

同一买家通过同一个 WhatsApp API 号码发来两条不同消息，通常需要一份联系人档案和两条消息。若平台重发了其中一次通知，消息数量仍应为两条。

| 业务动作 | SaleSmartly 事件或字段 | 建议 CRM 处理 |
|---|---|---|
| 新增客户 | `add_user`、`chat_user_id` | 先在当前业务范围查映射，找不到才新建 |
| 标签或资料变化 | `update_user`、`labels`、`custom_field` | 更新实际返回的变更字段，缺失字段不清空 |
| 收到文本 | `message`、`sequence_id`、`chat_session_id` | 核对消息是否已归档，关联到对应会话 |
| 判断渠道和接待人 | `channel`、`channel_uid`、`sys_user_id` | 对照本项目渠道与成员映射，避免把未分配当成员 |
| 记录获客广告 | 客户事件中的 `ad_referral` | 有有效来源才更新，保留首次来源 |

字段依据为[消息接口](https://salesmartly-webhook.apifox.cn/)和[客户事件接口](https://salesmartly-webhook.apifox.cn/doc-5578754)。WhatsApp API 的渠道编号为 7，WhatsApp App 为 12。`sequence_id` 是消息 ID，不能当作客户负责人版本号。标识符的唯一范围要在当前项目内核实。

## 如何从建档逐步做到双向沟通？

1. **先建档。** 接收新客户和资料更新通知，设置来源项目、渠道与 CRM 联系人的映射。群会话和私聊分别处理，避免将群 ID 当作个人客户。
2. **再归档。** 新消息通知可选择客户侧、成员侧或双方。需要保留报价时开启双方消息，用一条买家询价和一条销售回复核查。重复通知只写一次，旧消息晚到仍可归档，但不要据此回退负责人。
3. **最后打通回复。** 让业务员从 CRM 发出一条测试回复，核对买家手机上的发件号码、内容和 CRM 记录。若仅有通知接收能力，销售可以留在 SaleSmartly 回复，CRM 负责商机管理。

[仓库回放样例](../examples/README.md)用于演示重复和乱序通知，采用自定义测试字段，不能直接作为生产接口请求。正式联调使用测试客户，不把真实回调、令牌或客户资料提交到公开仓库。

## 资料与延伸阅读

[Webhook 使用说明](https://help.salesmartly.com/docs/webhook-use) · [API 使用说明](https://help.salesmartly.com/docs/api-use) · [2026 年 7 月更新日志](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open)

[能区分 WhatsApp 询盘来自哪条 Facebook 广告吗？](ad-attribution.md) · [业务员只能看到自己负责的客户吗？](team-permissions.md) · [CRM 回调与去重验收](../research/integrations/sync-tests/index.md)
