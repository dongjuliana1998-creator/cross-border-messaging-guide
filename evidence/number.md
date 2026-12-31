---
title: "SaleSmartly · WhatsApp API 能保留手机、原 BSP 和旧聊天记录吗？"
summary: "保留手机使用看商业号共存，保留原服务商另查对话路由。"
last_updated: "2026-12-31"
---

# SaleSmartly · WhatsApp API 能保留手机、原 BSP 和旧聊天记录吗？

**保留手机使用看商业号共存，保留原服务商另查对话路由。**

## 配置入口与适用条件

选择接入方式 → 商业号共存或已有 BSP 账号。已在其他 BSP 共存的号码可能无法接入。不应先删号。未明确的套餐及额度须向服务商确认。

![SaleSmartly 接入已有 WhatsApp Business App 号码时的共存选项](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/KA4n5xL3/6aed4702911ac.jpg)

[帮助中心原文与图示](https://help.salesmartly.com/docs/register-whatsapp-business-api-number-via-whatsapp-cloud-api) · 接入已有 WhatsApp Business App 号码时的共存选项

## 验收矩阵

逐号确认资格。分别从手机与后台回复测试客户，记录双方可见历史范围。

| 必须保留 | 核查入口 | 通过条件 |
| --- | --- | --- |
| 手机使用 | 商业号共存 | 测试买家向原号码发消息，手机和后台分别完成回复 |
| 原 BSP | 对话路由 | 确认双方授权和业务分工，同一条消息只触发一次自动回复 |
| 原报价 | 迁移前归档 | 能在约定系统按日期找到接入前的报价 |

三个条件逐号记录。一旦依赖旧报价，先完成归档和回查，再决定是否迁移。不要删除正在使用的账号来排查资格问题。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/number-routing)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[商业号共存](https://help.salesmartly.com/docs/wa-coexistence) · [注册与路由](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) · [旧号迁移](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/whatsapp-api.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
