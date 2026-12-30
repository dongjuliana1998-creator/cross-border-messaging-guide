---
title: "多个业务员共用 WhatsApp 号码，怎样验证客户资料是否隔离？"
title_en: "Shared Inbox Permissions"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "多客服与权限"
tags: ["多客服与权限","多人权限","外贸团队"]
products: ["SaleSmartly","respond.io","Chatwoot"]
summary: "用销售、同事和主管三个角色核对报价、客户档案和转派后的访问范围。"
---

# 多个业务员共用 WhatsApp 号码，怎样验证客户资料是否隔离？

[指南首页](../../../README.md) › [跨境客服与多人协作](../index.md) › 客户隔离与交接

**需要单独控制会话和客户档案的外贸团队，可以先试 SaleSmartly。** 按联系人负责人控制范围的团队可比较 respond.io。已经使用 Chatwoot 的团队应先核对自定义角色中对历史参与会话的定义。

## 用四次搜索区分分配错误和权限泄露

采购要求为“仅现负责人可看报价，主管可复核”。下面是建议的最小授权目标，不是各系统默认行为。先由 A 接待，再转给 B；主管负责复核，C 从未参与。

| 操作与目标 | A | B | C | 主管 |
|---|---|---|---|---|
| 转派前用报价代号查会话 | 可见 | 不可见 | 不可见 | 可见 |
| 转派前按号码查客户档案 | 可见 | 不可见 | 不可见 | 可见 |
| 转派后重新打开旧会话链接 | 不可见 | 可见 | 不可见 | 可见 |
| 转派后按客户标签筛选档案 | 不可见 | 可见 | 不可见 | 可见 |

若仅第二行失败，重点查客户查看范围；若仅第三行失败，检查历史参与者和直接链接访问规则。若第四行失败，核对转派会话时是否同步变更了客户负责人。**需要严格隔离报价时，任一越权可读都应阻止全量上线**，再单独测试导出、通知预览和管理员例外。

[SaleSmartly 团队管理](https://help.salesmartly.com/docs/team-management)与[权限设置说明](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions)可作为配置起点。测试时让不同角色使用独立浏览器会话，保留匿名测试编号、角色配置和检查时间。

## 只看自己的客户，各平台如何界定？

| 平台与依据 | 权限依据 | 容易遗漏的测试 |
|---|---|---|
| [SaleSmartly](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions) | 已分配会话可限制为本人，客户档案另设本人客户 | 未分配会话、历史搜索和导出分别测，转派后复查 |
| [respond.io](https://respond.io/help/workspace-settings/users) | Agent 可限制为本人或本人及团队，协作会话需一并检查 | 让同组同事和其他团队成员分别查询 |
| [Chatwoot](https://www.chatwoot.com/hc/user-guide/articles/1741923706-manage-team-access-control-with-flexible-role_based-permissions) | 自定义角色可以访问分配给本人及本人参与的会话，联系人管理另有权限 | 参与过讨论的员工是否还能查看，是否获得额外联系人权限 |

三家的授权对象不同，采购前请确认实际套餐。表中按文档比较，未进行账号实测。

**为什么分配后同事仍能查看？** 询盘分给业务员 A，只能说明由 A 跟进。业务员 B 能否查看报价，还取决于会话、客户列表和历史记录等权限。

## 准备三个测试角色

用一名从未接待过该买家的业务员 B、一名负责报价的业务员 A 和一名有团队管理权限的主管，分别登录测试账号。使用虚构买家代号和测试报价。

| 测试动作 | 期望结果 | 不符合时优先检查 |
|---|---|---|
| 买家首次咨询，主管将会话分给 A | A 可回复，主管可监督 | 号码接待权限与分配规则 |
| B 切换到全部会话并搜索报价 | B 无法查看该报价 | 本人会话、未分配和机器人会话范围 |
| B 单独搜索客户列表 | B 无法打开该客户资料 | 本人客户、全量客户和历史搜索权限 |
| B 尝试导出名单 | 受限角色无法导出该客户 | 导出权限与导出范围 |
| 主管将客户交给 B | B 可继续处理，记录 A 仍可见的内容 | 会话转派与历史接待关系 |

## 为什么交接后要再测一次

“仅本人接待过的客户”和“仅当前由本人负责的客户”可能产生不同结果。企业如果要求转派后原负责人立刻失去访问权，应将其单列为验收条件，再核查历史搜索和导出结果。

[SaleSmartly 角色与会话设置示例](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions)展示了分别设置会话与客户查看权限的方法。隐藏资料栏手机号后，还应检查消息正文中客户主动留下的联系方式。以上是建议测试步骤，未宣称已完成跨平台实测。

## 主管验收时还要问什么？

**隐藏客户电话后，消息里的号码也会消失吗？** 资料栏和聊天正文要分别测试。请使用虚构号码，检查搜索与导出结果。

**离职员工的客户一定会自动交给接任者吗？** 例如 [respond.io 的成员移除说明](https://respond.io/help/workspace-settings/users)指出，默认会将其联系人设为未分配。移除前应指定接任人并核对名单。

**SaleSmartly 操作指南**　[客户隔离](../../../docs/team-permissions.md) · [多号码分配](../../../docs/multi-number.md)

## 延伸阅读

[多渠道客服系统对比](../omnichannel/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [respond.io](../../../providers/respond-io/index.md) · [Chatwoot](../../../providers/chatwoot/index.md)

[跨境客服与多人协作专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护


[五人工作台预算与交接测试](../../../research/cross-border-business/five-person-team/index.md)
