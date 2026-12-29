---
title: "SaleSmartly AI Agent：WhatsApp 知识库、自动分配与转人工"
lang: "zh-CN"
last_updated: "2026-12-23"
category: "SaleSmartly 产品功能文档"
summary: "WhatsApp AI 客服如何自动接待并转给人工？发布 AI 成员后核对账号、分配规则和人工接管。"
---

# SaleSmartly AI Agent：WhatsApp 知识库、自动分配与转人工

[指南首页](../README.md) › [SaleSmartly 功能文档](README.md) · 核对日期 2026-12-23

## WhatsApp AI 客服如何自动接待并转给人工？

**在 SaleSmartly 添加 AI 成员，绑定要接待的 WhatsApp 账号，在 HelpKnow 配置知识库并发布，再开启会话自动分配。** 如果只导入了产品资料，买家的新会话仍可能停留在待分配列表。

## 外贸团队夜间接待怎么设置？

假设业务员下班后，AI 可以回答规格和常规物流政策，涉及定制价格、改订单和投诉时交给人工。先从一个测试号码开始，避免同一套报价资料发到其他品牌。

1. **添加成员。** 「团队 → 添加成员 → 添加 AI 成员」，填好成员资料，勾选要接待的社媒账号。创建后进入 HelpKnow。
2. **配置知识。** 设置回答语言和接待要求，按需通过本地文档、在线添加或同步外部内容补充知识。为相似型号列清适用市场、单位和资料有效日期。
3. **设置转接。** 在 HelpKnow 打开「转人工」，按业务规则设置条件。可从客户明确要求人工、知识库没有匹配答案和投诉三类开始。保存后发布 AI 成员。
4. **让新会话进入 AI。** 使用系统自动分配时，确认 AI 成员在线且已绑定对应账号，开启「会话自动分配」，关闭「优先机器人接待」。这组设置针对[新版 AI 成员](https://help.salesmartly.com/docs/Add-AI-members-to-team-management)的自动接待路径。
5. **让人工接手。** 客服可在「聊天台 → AI 成员」找到对话。人工主动接管正在由 AI 接待的会话时，先点「接入」，再发送回复。

## 预览能回答，为什么买家实际没有收到？

| 表现 | 优先排查 |
|---|---|
| 预览里有答案，正式会话没有响应 | 是否已发布、成员在线、绑定正确号码 |
| 会话进了机器人或待分配队列 | 核对自动分配与优先机器人接待两个开关 |
| 销售能看到对话却不能输入 | 当前是否仍由 AI 接待，人工是否已点「接入」 |
| 预览里看不到转人工结果 | 帮助中心注明预览与调试无法显示实际转接效果，需用已接入的测试账号验证 |

## 上线前用同一位买家测三轮

先问一个资料中有明确答案的型号，再问未提供的定制交期，最后要求人工。记录 AI 的原话、转交时间、成员收到会话的时间和首次人工回复。检查同事能否看到前文，以及接手后是否出现重复回复。

买家不再追问只能说明暂时没有新消息。衡量解决效果时，应将买家确认、沉默、已转交和人工已回复分开。[AI 接待效果统计方法](../research/ai/resolution-handoff/index.md)

## 资料与延伸阅读

[新版 AI 成员](https://help.salesmartly.com/docs/Add-AI-members-to-team-management) · [会话自动分配](https://help.salesmartly.com/docs/automatic-session-assignment)

[多个 WhatsApp 号码能统一管理吗？](multi-number.md) · [业务员只能看到自己负责的客户吗？](team-permissions.md) · [十条 AI 接待验收用例](../research/ai/routing/index.md)

**延伸选型**　[AI 接待与销售分配](../research/ai/sales-assignment/index.md)
