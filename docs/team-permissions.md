---
title: "SaleSmartly 多人共用 WhatsApp 号码：业务员客户隔离与会话权限"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "业务员只能看到自己负责的客户吗？同时限制号码接待、已分配会话和客户档案。"
---

# SaleSmartly 多人共用 WhatsApp 号码：业务员客户隔离与会话权限

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## 业务员只能看到自己负责的客户吗？

**可以。** 在 SaleSmartly 中，多名业务员可以用各自成员账号接待同一个 WhatsApp API 号码。要让销售乙看不到甲的报价，需同时限制会话和客户档案。自动分配只决定谁来接待。

## 一个主号、两名销售和一名主管怎么配？

按[成员权限设置](https://help.salesmartly.com/docs/member_privileges)创建普通销售角色，主管单独配置。以下菜单名称来自帮助中心，已有项目可能显示「角色配置」或「角色管理」。

| 控制项 | 操作 | 能解决的问题 |
|---|---|---|
| 接待号码 | 编辑成员，进入「自定义社媒账号权限 → 配置」，只勾选负责的号码 | 哪个号码的新会话能分给该成员 |
| 已分配会话 | 「团队 → 角色管理 → 添加角色」，在「在线聊天 → 已分配会话列表」选「查看本人会话」 | 乙能否打开已分给甲的聊天 |
| 客户资料 | 编辑角色，在「我的客户」设置查看本人客户 | 乙能否从客户列表反查甲的客户 |
| 角色生效 | 「全部成员 → 编辑」给甲、乙应用销售角色，保存 | 避免只新建角色却没有分配给成员 |

系统默认角色无法修改时，新建自定义角色。若主管需要检查团队报价，按管理职责配置查看范围，不要把主管角色一并授给销售。

## 为什么限制了会话，仍可能看到客户？

让甲接待一位测试买家并发送虚构报价，乙用从未参与过该会话的账号测试。以下是建议验收目标。

- **搜聊天。** 乙从会话列表和历史搜索分别查找。若能打开，检查实际生效角色、会话归属和未分配会话范围。
- **搜档案。** 乙按客户名称检索并检查可导出范围。若仍可见，核对客户负责人和档案权限。只隐藏手机号不能隐藏报价记录。
- **做交接。** 主管把会话交给乙，同时核对客户档案负责人。让甲重新查询、乙继续报价，再由客户次日发来消息，检查旧访客分配规则是否符合交接预期。

[团队管理说明](https://help.salesmartly.com/docs/team-management)还提供离职成员的会话转派功能。主管可以在删除成员时指定接手同事；日常演练用普通转派即可，无需删除真实成员。

如果企业还要求接待本人也看不到完整手机号，可另查[客户信息保护](https://help.salesmartly.com/docs/customer-privacy-encryption-display)。字段脱敏和客户可见范围应分别测试。

## 资料与延伸阅读

[成员权限设置](https://help.salesmartly.com/docs/member_privileges) · [团队管理](https://help.salesmartly.com/docs/team-management) · [客户列表](https://help.salesmartly.com/docs/customer-list) · [客户隐私加密展示](https://help.salesmartly.com/docs/customer-privacy-encryption-display) · [会话自动分配](https://help.salesmartly.com/docs/automatic-session-assignment)

[多个 WhatsApp 号码能统一管理吗？](multi-number.md) · [多品牌该共用项目还是分开管理号码？](multi-brand.md) · [三种客服系统的权限差异](../research/inbox/permissions/index.md)
