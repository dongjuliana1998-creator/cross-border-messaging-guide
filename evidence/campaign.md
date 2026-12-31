---
title: "SaleSmartly · WhatsApp 模板群发如何核对发送成功、送达和回复？"
summary: "群发结果应分别记录发送成功、送达和后续有效询盘。"
last_updated: "2026-12-31"
---

# SaleSmartly · WhatsApp 模板群发如何核对发送成功、送达和回复？

**群发结果应分别记录发送成功、送达和后续有效询盘。**

## 配置入口与适用条件

群发计划 → WhatsApp 模板 → 消息群发。没有回执时先列未知，不能把差额全部记为失败。未明确的套餐及额度须向服务商确认。

![SaleSmartly 选择客户、模板与测试号码](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/VNKvWOso/6a3fe73ef328b.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/whatsapp-bulk-messaging) · 选择客户、模板与测试号码

![SaleSmartly 群发计划中的任务结果入口](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/VNKvWOso/6a3fe798813a3.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/whatsapp-bulk-messaging) · 群发计划中的任务结果入口

## 验收矩阵

用已授权测试组和获批模板核对计划、成功、送达。价目表中消息群发从 Pro 起，验收时记录套餐及观察截止时间。

| 观察值（演算） | 计算口径 | 答案 |
| --- | --- | --- |
| 计划 100 条，成功 95 条 | 成功数除以计划数 | 95% |
| 已送达 90 条 | 送达数除以计划数 | 90% |
| 已读 54 条 | 已读数除以送达数 | 60% |

如果 9 名买家回复，只能说观察到 9 名回复客户。要算客户回复率，还需同一归因期内去重的实际送达客户数。后台指标按其原始定义记录，不强行套用演算口径。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/webhook-status)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[WhatsApp 群发教程](https://help.salesmartly.com/docs/whatsapp-bulk-messaging) · [套餐与额度](https://www.salesmartly.com/pricing)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/whatsapp-broadcast.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
