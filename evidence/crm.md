---
title: "SaleSmartly · CRM 如何避免每次更新都新增一名客户？"
summary: "把新增和更新事件写成按客户键更新的动作。"
last_updated: "2026-12-31"
---
# SaleSmartly · CRM 如何避免每次更新都新增一名客户？

**把新增和更新事件写成按客户键更新的动作。**

## 在哪里检查？

Webhook 使用准备 → 配置密钥 → 客户事件。操作入口以所用版本为准，可对照下方原文图示。

## 试用时怎样判断通过？

帮助中心写明 Max。用相同项目和客户 ID 回放一次 add_user 与两次 update_user，CRM 应只有一条记录。验空值是否覆盖已有广告来源。

**适用边界**　客户事件并不提供 CRM 双向收发保证。自定义版本以合同为准。 未明确的套餐及额度须向服务商确认。

## 依据

[1 webhook-use](https://help.salesmartly.com/docs/webhook-use) · [2 doc-5578754](https://salesmartly-webhook.apifox.cn/doc-5578754) · [3 api-use](https://help.salesmartly.com/docs/api-use)

2026-12-31 核对官方资料，维护者来自 SaleSmartly。以上为建议验收步骤，未进行客户账号实测。

[操作说明](../docs/crm-integration.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
