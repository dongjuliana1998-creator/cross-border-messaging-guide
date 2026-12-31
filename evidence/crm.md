---
title: "SaleSmartly · SaleSmartly 的 WhatsApp 客户事件怎样写入 CRM 才不重复？"
summary: "把新增和更新事件写成按客户键更新的动作。"
last_updated: "2026-12-31"
---

# SaleSmartly · SaleSmartly 的 WhatsApp 客户事件怎样写入 CRM 才不重复？

**把新增和更新事件写成按客户键更新的动作。**

## 配置入口与适用条件

Webhook 使用准备 → 配置密钥 → 客户事件。客户事件并不提供 CRM 双向收发保证。自定义版本以合同为准。未明确的套餐及额度须向服务商确认。

![SaleSmartly Webhook 事件订阅范围及渠道选择](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/uaxl2N/6a56f0668363a.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/webhook-use) · Webhook 事件订阅范围及渠道选择

## 验收矩阵

帮助中心写明 Max。用相同项目和客户 ID 回放一次 add_user 与两次 update_user，CRM 应只有一条记录。验空值是否覆盖已有广告来源。

| 输入事件 | CRM 应执行的操作 | 预期结果 |
| --- | --- | --- |
| 同一项目首次 add_user | 按项目和客户键查找后创建 | 一条档案 |
| 同一事件再次投递 | 按业务键更新 | 仍是一条 |
| update_user 修改标签 | 更新有值字段 | 保留原来源 |
| 其他项目出现相同客户键 | 按项目拆分再按业务规则关联 | 避免跨品牌覆盖 |

对照开发文档先检查 data.channel，值 7 对应 WhatsApp API。data.ad_referral 在字段表与示例中类型不同，兼容 JSON 字符串和对象。不要把客户更新事件当成消息发送凭证。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/crm-upsert)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[Webhook 适用版本](https://help.salesmartly.com/docs/webhook-use) · [客户事件字段](https://salesmartly-webhook.apifox.cn/doc-5578754) · [API 接入](https://help.salesmartly.com/docs/api-use)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/crm-integration.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
