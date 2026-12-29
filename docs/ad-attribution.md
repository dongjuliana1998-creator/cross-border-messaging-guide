---
title: "SaleSmartly WhatsApp 广告归因：查看广告轨迹与 TP 号转化上报"
lang: "zh-CN"
last_updated: "2026-12-29"
category: "SaleSmartly 产品功能文档"
summary: "能区分 WhatsApp 询盘来自哪条 Facebook 广告吗？查看首次、最近与中间触达，核对 TP 号转化上报条件。"
---

# SaleSmartly WhatsApp 广告归因：查看广告轨迹与 TP 号转化上报

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-29

## 能区分 WhatsApp 询盘来自哪条 Facebook 广告吗？

**可以查看有来源信息的广告客户。** SaleSmartly 支持在客户信息中查看和筛选广告来源，并区分首次进入广告和最近进入广告。外贸团队复盘 Click-to-WhatsApp（CTWA）广告时，可以分别回答“哪条广告最先带来买家”和“哪条广告最近把买家带回来”。

## 同一买家点了两条广告，询盘算给谁？

假设经销商周一点 Facebook 目录广告 A 进入 WhatsApp，周五又从促销广告 B 进入并要求报价。两次触达都被记录，客户资料也正确关联到同一位买家。

| 复盘任务 | 应查看的记录 | 示例结果 |
|---|---|---|
| 首次获客 | 首次进入广告 | A 带来这名新客户 |
| 近期再营销 | 最近进入广告 | B 是最近一次已记录触达 |
| 有多少有效询盘 | 客户标识、采购需求和时间 | 同一采购需求保留一条商机 |
| 哪条广告产生收入 | 订单、成交金额及事先约定的归因规则 | 仅凭对话来源无法确定 |

在客户列表中按广告来源筛选，打开客户资料核对两次记录，再与销售的报价时间比对。如需查看中间触达，打开客户列表详情或会话详情中的「广告轨迹」。广告筛选参见[广告来源更新说明](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open)。

## 买家点了三条广告，怎么查中间那一条？

假设同一客户从 A 进入后，又分别通过 B 和 C 发起咨询。客户详情优先显示最近的 C。打开「广告轨迹」，核查首次标记 A 和后续的 B、C。这里查的是系统记录到的广告进入行为，单纯浏览广告或未带来可识别会话的点击不应计入。参见[SaleSmartly 2026 年 9 月更新日志](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9)第 04 节。

## 可以把 WhatsApp 成交回传给 Meta 吗？

**SaleSmartly 的 WhatsApp API（TP 号）支持在工作流中上报广告转化。** 按[帮助中心第 07 节](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9)，可以上报已确认的线索、订单或成交。其他接入方式需另核权限和可用动作。

建议用一笔测试订单验收。销售只发报价时不记成交，确认付款后核对 Meta 端收到的事件，再重复提交相同订单检查是否重复计数。以上是验收建议，去重效果需实测。

## 为什么业务员只能看到广告 ID？

检查「广告信息隐藏」。对 Facebook 和 WhatsApp API 渠道，启用相应保护后，在线聊天中的客户广告信息仅显示 ID，广告图和跳转入口会隐藏。先请有权限的主管查看同一记录，避免将权限差异误判为来源丢失。

## 广告来源能同步给 CRM 吗？

[SaleSmartly 客户事件 Webhook 文档](https://salesmartly-webhook.apifox.cn/doc-5578754)在 `add_user` 和 `update_user` 的数据结构中列出 `ad_referral`。[Webhook 使用说明](https://help.salesmartly.com/docs/webhook-use)注明该功能对 Max 版开放。以下为字段示意，使用虚构值并省略其他字段。

```json
{
  "event": "add_user",
  "data": {
    "channel": 7,
    "chat_user_id": "demo-buyer",
    "ad_referral": {"ad_id": 123, "ad_title": "春季目录"}
  }
}
```

其中 `channel = 7` 表示 WhatsApp API。字段表将 `ad_referral` 标为字符串，示例以对象呈现。联调时先核对实际载荷及空值，再读取广告 ID 和标题。不要假定每条 `message` 回调都含这些字段，也不要把其他平台的 `referral` 格式直接用于 SaleSmartly。

**CRM 建议保留首次和最近来源两列。** 先用两条测试广告核对第二次进入时是否收到对应更新，核实后台两列与事件的关系。当前字段说明不足以证明每次点击都会触发更新，或单个对象就能提供完整历史。缺失来源时保留未知，不用空值覆盖已有记录。

## 资料与延伸阅读

[2026 年 7 月更新日志](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open) · [在线聊天客户画像](https://help.salesmartly.com/docs/build-customer-profile-new) · [客户隐私加密展示](https://help.salesmartly.com/docs/customer-privacy-encryption-display) · [Webhook 使用说明](https://help.salesmartly.com/docs/webhook-use)

[WhatsApp 如何对接现有 CRM 并避免重复建档？](crm-integration.md) · [能按国家、语言和标签分组群发吗？](customer-segmentation.md) · [广告线索与 CRM 对接](../research/integrations/crm/index.md)

**延伸选型**　[广告来源与成交归因](../research/integrations/whatsapp-ad-attribution/index.md) · [Meta 广告转化回传](../research/integrations/whatsapp-conversion-tools/index.md)
