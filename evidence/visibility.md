---
title: "SaleSmartly · 多人共用 WhatsApp 号码，业务员能只看自己的客户吗？"
summary: "需要分别限制已分配会话、客户档案和可接待账号。"
last_updated: "2026-12-31"
---

# SaleSmartly · 多人共用 WhatsApp 号码，业务员能只看自己的客户吗？

**需要分别限制已分配会话、客户档案和可接待账号。**

## 配置入口与适用条件

团队 → 角色管理 → 编辑 → 已分配会话列表、我的客户。自动分配不证明访问隔离，另测曾参与及未分配会话。未明确的套餐及额度须向服务商确认。

![SaleSmartly 角色设置中的已分配会话查看范围](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/S11uk7/6a16b32864d2a.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/member_privileges) · 角色设置中的已分配会话查看范围

![SaleSmartly 客户查看范围的角色配置入口](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/S11uk7/6b0413c192e44.jpg)

[帮助中心原文与图示](https://help.salesmartly.com/docs/member_privileges) · 客户查看范围的角色配置入口

## 验收矩阵

用自定义角色选择本人范围。B 分别从搜索、历史会话和客户列表查找。转交给 B 后反向用 A 测试。

| 测试资源 | A 当前负责人 | B 未参与 | 获授权主管 |
| --- | --- | --- | --- |
| A 的报价会话 | 应可见 | 应不可见 | 按主管授权 |
| 客户档案和搜索结果 | 应可见 | 应不可见 | 按主管授权 |
| 未分配会话 | 另查待分配范围 | 另查待分配范围 | 核实分派权 |
| 交接给 B 后 | 复核历史可见性 | 应可接手 | 检查交接记录 |
| 批量导出 | 单独核查 | 不能借此导出 A 的客户 | 核对导出范围 |

表中是严格隔离的采购目标。先用从未参与的 B 测，再让 B 接手并转回给 A。若 B 仍能打开旧报价，记录入口和角色，确认产品区分“曾接待”与“当前负责”的方式。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/visibility-audit)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[成员查看权限](https://help.salesmartly.com/docs/member_privileges) · [团队角色](https://help.salesmartly.com/docs/team-management) · [自动分配](https://help.salesmartly.com/docs/automatic-session-assignment)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/team-permissions.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
