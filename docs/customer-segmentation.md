---
title: "SaleSmartly 客户分组：按国家、语言和访客标签筛选 WhatsApp 群发名单"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "能按国家、语言和标签分组群发吗？从客户列表筛选、追加批次标签，再核对发送账号。"
---

# SaleSmartly 客户分组：按国家、语言和访客标签筛选 WhatsApp 群发名单

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 能按国家、语言和标签分组群发吗？

**可以。** [SaleSmartly 客户列表](https://help.salesmartly.com/docs/customer-list)可按国家、城市、语言、访客标签、当前客服等条件筛选客户，再组织群发。先在客户列表确认受众，进入 WhatsApp API 计划后再核对账号和最终名单。不能假定两个页面提供完全相同的筛选控件。

## 示例：只给马来西亚的英语经销商发新品目录

运营希望覆盖「马来西亚、偏好英语、经销商、已订阅新品」四个条件的交集。以下为演示记录，营销许可要能追溯到原始凭证。

| 买家 | 市场及语言 | 客户属性 | 本次处理 |
|---|---|---|---|
| A | 马来西亚，英语 | 经销商，已订阅 | 纳入英语批次 |
| B | 马来西亚，马来语 | 经销商，已订阅 | 转入待准备的马来语批次 |
| C | 新加坡，英语 | 经销商，已订阅 | 本次市场不符 |
| D | 马来西亚，英语 | 经销商，已退订 | 排除，即使还有旧订阅标签 |
| E | 马来西亚，语言未知 | 经销商，已订阅 | 核实语言，不按区号猜测 |

## 怎样把这组客户带进群发计划？

1. 在「客户 → 客户列表」限定渠道和市场，按语言、访客标签进一步缩小范围。若当前界面不能一次组合所有条件，分步筛选并复核。以上例为准，最终只应保留 A。
2. 给通过核对的客户**追加**本次批次标签。选择「覆盖」会清掉其他标签，可能丢失经销商身份或销售阶段。长期客户属性用访客标签，本次咨询是报价还是售后用会话标签。
3. 在「群发计划 → 消息群发」创建 WhatsApp API 计划，按可用条件选择这批受众。对照人数和样例联系人，核对模板语言及实际发送号码。若计划里无法复现相同名单，先暂停提交。

## 从 Excel 导入时，哪个字段决定发信号码？

按[官方导入模板](https://help.salesmartly.com/docs/Customer-Information)填写。以下为模板列名，不能直接当作 API 参数。

| 字段 | 用途 | 检查点 |
|---|---|---|
| `phone` | 买家手机号 | 按模板保留国家区号、空格和本地号码，号码列设为文本 |
| `whatsapp_account` | 归属 WhatsApp 账号 | 填已授权的账号，该导入方式一位客户限绑一个归属账号 |
| `Customer_service_officer` | 归属客服 | 填成员 ID，不能用业务员姓名代替 |
| `labels` | 客户标签 | 按模板格式写入分组标识，不能当作同意凭证 |

若导出名单只得到一页，检查是否只选了当前页。帮助中心还注明客户列表单次最多导出 10,000 条，超出只导出最近 10,000 条。分批导出时用互不重叠的创建时间范围，并核对总数。

## 资料与延伸阅读

[客户列表](https://help.salesmartly.com/docs/customer-list) · [标签管理](https://help.salesmartly.com/docs/tags-management) · [客户导入字段](https://help.salesmartly.com/docs/Customer-Information) · [WhatsApp 消息群发教程](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)

[怎样给已同意接收促销的老客户群发，降低账号风险？](whatsapp-broadcast.md) · [多个 WhatsApp 号码能统一管理吗？](multi-number.md) · [Excel 名单导入与导出验收](../research/marketing/broadcast/index.md)

**延伸选型**　[国家、语言与标签分组](../research/marketing/audience-segmentation/index.md)
