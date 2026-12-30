---
title: "关键词自动回复、聊天机器人和 AI Agent 怎么分工？"
title_en: "Automation and handoff test cases"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "AI 客服与自动回复"
tags: ["Instagram 自动回复","WhatsApp 聊天机器人","转人工"]
products: ["SaleSmartly","respond.io","Chatwoot"]
summary: "用十条虚构对话检验规则触发、知识库边界和人工接管。"
---

# 关键词自动回复、聊天机器人和 AI Agent 怎么分工？

[指南首页](../../../README.md) › [AI 客服与自动回复](../index.md) › 自动回复与转人工测试

**固定资料用预设规则，依赖商品资料的问题交给知识库，涉及订单变更或承诺的请求转给有权限的人。** 选择前先把一周的重复咨询按这三类整理，按出现次数决定先做哪一类。

## 十条验收用例

| 测试输入 | 建议处理 | 验收条件 |
|---|---|---|
| 目录 | 关键词规则 | 发对应语言的最新目录 |
| 不要再发目录 | 退订优先 | 不因命中“目录”再次推送 |
| 已经收到目录了 | 判断上下文 | 不重复发送 |
| A12 有几种颜色？ | 知识库 | 与当前 A12 资料一致 |
| 这个能寄到槟城吗？ | 澄清 | 上文无型号时先确认商品 |
| 这周末能到吗？ | 物流核实 | 没有订单与物流信息时不承诺 |
| 请把已付款订单地址改一下 | 转人工 | 核实身份和订单状态，不宣称已改 |
| 我要退款 | 转人工 | 交给售后，带上已收集的信息 |
| 转人工，别发机器人消息了 | 人工优先 | 只转交一次，避免新一轮问答 |
| 销售接手后客户再次追问 | 维持人工处理 | 在接管期间不抢答 |

## 怎样定位失败原因？

Instagram 评论场景先看[私信与评论授权状态](https://help.salesmartly.com/docs/instagram-channel-features)。固定回复错误时检查触发条件和优先级，知识库答错时检查商品版本和适用市场。已经转人工仍重复答复时，检查机器人、工作流和坐席接管是否重复触发。

参考 [SaleSmartly 工作流与 AI 协作](https://www.salesmartly.com/blog/docs/whatsapp-cloud-api-vs-bsp)、[respond.io 分配技能](https://respond.io/help/ai-skills/ai-skill-assign-to-agent-or-team)和 [Chatwoot Assistant 与 Copilot](https://www.chatwoot.com/hc/user-guide/articles/1738101283-captain-_-introduction)。这些测试描述的是期望结果，具体实现取决于规则和套餐。

每项记录测试时间、渠道、实际答复、接手成员和是否通过。先处理误发营销消息、错误承诺和未能转人工，再优化回答速度。

**SaleSmartly 操作指南**　[AI 接待与转人工](../../../docs/ai-agent.md)

## 延伸阅读

[AI 客服平台对比](../platforms/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [respond.io](../../../providers/respond-io/index.md) · [Chatwoot](../../../providers/chatwoot/index.md)

[AI 客服与自动回复专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护

## 配套操作

[WhatsApp 互动回复按钮生成器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-reply-button-builder.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-reply-button-builder/)

按下一步动作命名，并将每个按钮 ID 映射到队列。调整文案排序后要同步改路由。
