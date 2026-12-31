---
title: "SaleSmartly · WhatsApp AI 客服转人工如何确认真人已接手？"
summary: "把触发转交和真人实际回复拆成两项。"
last_updated: "2026-12-31"
---

# SaleSmartly · WhatsApp AI 客服转人工如何确认真人已接手？

**把触发转交和真人实际回复拆成两项。**

## 配置入口与适用条件

团队 → 添加 AI 成员 → HelpKnow → 转人工规则 → 发布。没有转人工不能计为成功解决。另核 AI 配额。未明确的套餐及额度须向服务商确认。

![SaleSmartly AI 成员转人工规则与意图设置](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/Ok5u9gCu/6a0c2163a58e7.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/Add-AI-members-to-team-management) · AI 成员转人工规则与意图设置

## 验收矩阵

配置测试关键词并选择接待账号。用命中、未命中和无人在线三组问题，分别记录规则触发、接手人和首条人工回复。

| 输入 | 应记录的事件 | 失败信号 |
| --- | --- | --- |
| 普通咨询 | AI 回复与知识依据 | 正常咨询被反复转交 |
| 明确投诉 | 触发时刻、目标队列、真人首响 | 只有排队提示 |
| 无人值班 | 实际兜底动作和后续接手人 | 会话无人负责 |

例如 09:00 收到咨询，09:01 触发转交，09:04 真人回复。客户总等待 4 分钟，转交后等待 3 分钟。未等到真人回复应计为待接手，不能计为零秒。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/number-routing)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[AI 成员与转交](https://help.salesmartly.com/docs/Add-AI-members-to-team-management) · [套餐与额度](https://www.salesmartly.com/pricing)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/ai-agent.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
