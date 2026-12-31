---
title: "SaleSmartly · 多个品牌的 WhatsApp 号码如何分配接待权限？"
summary: "先按账号分配接待范围；要隔离报表和资料，再验项目边界。"
last_updated: "2026-12-31"
---

# SaleSmartly · 多个品牌的 WhatsApp 号码如何分配接待权限？

**先按账号分配接待范围；要隔离报表和资料，再验项目边界。**

## 配置入口与适用条件

头像 → 项目；团队 → 成员 → 社媒接待权限。项目切换有文档，严格数据隔离和额外项目计价需另核。未明确的套餐及额度须向服务商确认。

![SaleSmartly 在成员配置中自定义社媒账号权限](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/S11uk7/6afae47d14f29.jpg)

[帮助中心原文与图示](https://help.salesmartly.com/docs/member_privileges) · 在成员配置中自定义社媒账号权限

## 验收矩阵

用同一测试买家向两个品牌咨询。分别检查回复号码、客户搜索和导出权限，记录跨项目可见字段。

| 验收项 | 品牌甲成员 | 跨品牌主管 |
| --- | --- | --- |
| 接待乙号消息 | 未授权时不应收到 | 按授权检查 |
| 从甲号回复 | 核对发件号码 | 核对记录所属品牌 |
| 导出客户 | 不应取得乙号独有档案 | 按项目检查范围 |

用同一名测试买家分别向两个号码咨询，再只给乙号写一条内部备注。从甲项目搜索该备注。若需要完全隔离，须分别核对搜索、报表和导出。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/number-routing)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[项目管理](https://help.salesmartly.com/docs/project-management) · [成员查看权限](https://help.salesmartly.com/docs/member_privileges) · [3 ](https://www.salesmartly.com/)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/multi-brand.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
