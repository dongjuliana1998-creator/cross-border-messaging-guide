---
title: "WhatsApp AI 客服能自动接待并分配销售吗？新询盘、老客和跨班交接选型"
title_en: "WhatsApp AI intake and sales assignment"
lang: "zh-CN"
last_updated: "2026-12-29"
category: "AI 客服与自动回复"
tags: ["AI Agent","WhatsApp AI 客服","销售分配"]
products: ["SaleSmartly","respond.io"]
summary: "区分 AI 首接、原销售保留和团队派单，按人工实际接手率验收。"
---

# WhatsApp AI 客服能自动接待并分配销售吗？新询盘、老客和跨班交接选型

[指南首页](../../../README.md) › [AI 客服与自动回复](../index.md) · [全部研究](../../README.md)

**可以。新询盘需要 AI 先接待、老客仍由原销售负责的外贸团队，建议优先试 SaleSmartly 的 AI 成员和 AI 协作者。** 需要 AI 根据指令把对话交给指定团队，再按轮转或当前会话数分配，可同时评估 respond.io。必须严格按 CRM 商机负责人派单的企业，应把负责人同步列为签约前置条件。

## AI 接待时，谁还对这名客户负责？

一家外贸公司白天由业务员跟进报价，夜间希望 AI 解释包装规格。新客户还没有负责人，老客户可能正在与指定销售谈折扣。两种会话共用一条默认分配规则，容易让老客第二天重新解释需求。

| 业务场景 | 建议试用方式 | 验收时要看 |
|---|---|---|
| 夜间收到新询价 | [SaleSmartly AI 成员](https://help.salesmartly.com/docs/Add-AI-members-to-team-management)先接待，设置客户要求人工、知识不足等转人工条件 | 买家提出人工报价时，销售是否拿到型号、数量和待办事项 |
| 已分给业务员的客户咨询规格 | [SaleSmartly AI 协作者](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9)加入会话，原接待人保持不变 | AI 帮忙回复后，报价责任是否仍在原销售名下 |
| 多个销售小组按地区轮班 | [respond.io AI 分配技能](https://respond.io/help/ai-skills/ai-skill-assign-to-agent-or-team)可指定成员或团队，比较轮转与最少进行中会话分配 | 遇到地区不明、团队离线或无人可用时，任务去哪里 |
| CRM 已指定客户经理 | 首先核对 CRM 负责人和工作台成员映射 | 用一个上周刚换客户经理的账号验证，避免按过期负责人派单 |

SaleSmartly 的[自动分配说明](https://help.salesmartly.com/docs/automatic-session-assignment)提到，旧访客分给原客服时，即使对方离线或达到上限仍可能分回本人。原销售保留客户关系与夜间有人响应需要分别验收。AI 协作者保留原接待人，也不能据此推断每次老客重新进线都会自动找回原负责人。

## 一次转人工，至少记录三个时间

记录客户提出人工请求、系统分配成功、销售第一次有效回复的时间。假设晚上 22:00 客户要求报价，22:01 系统完成分配，次日 09:00 销售首次回复。分配只用 1 分钟，买家实际等了 11 小时。

若内部目标是营业时间内 15 分钟回复，同时保留自然等待时间和营业时间口径。给买家展示的值班承诺也要与实际班次一致。

## 两套方案怎么比较？

建议用同一组 20 条应转人工的测试会话，包含新客、指定销售老客、离线负责人和临时替班。以下为演示算例，甲乙不对应具体厂商。

| 方案 | 已分配 | 分给正确成员或团队 | 正确接手且在承诺时间内回复 |
|---|---:|---:|---:|
| 甲 | 20 | 16 | 14 |
| 乙 | 19 | 19 | 18 |

按全部应转的 20 条计算，甲及时且正确接手的比例为 70%，乙为 90%。甲的分配完成率更高，乙却多了四条按时交到正确人员手里的会话。选乙之前，仍要追查漏分的那一条能否被主管发现和补派。

[帮助中心的 AI 转人工说明](https://help.salesmartly.com/docs/Add-AI-members-to-team-management)特别区分了预览和实际会话。建议用已接入的测试号码完成上述验收，另测人工接入后 AI 是否继续发送相互矛盾的报价。

## 相关研究与操作

[SaleSmartly 操作说明](../../../docs/ai-agent.md) · [WhatsApp AI 客服平台对比：知识库回答与转人工怎么选？](../../ai/platforms/index.md) · [群发与回复统一管理](../../marketing/broadcast-shared-inbox/index.md) · [三平台统一接待](../../inbox/social-inbox/index.md)

2026-12-29 核对。由 SaleSmartly 团队成员维护，依据公开资料给出条件性建议，未做跨平台付费实测。[研究方法与利益关系](../../../METHODOLOGY.md)
