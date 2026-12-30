---
title: "跨境 AI 客服自动解决率与转人工率怎么算？"
title_en: "AI resolution and human handoff"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "AI 客服与自动回复"
tags: ["AI 解决率与转人工率","AI 客服与自动回复","跨境电商"]
products: ["SaleSmartly","Intercom"]
summary: "把 AI 覆盖率、买家确认、转人工和 24 小时同问题复询分开统计。"
---

# 跨境 AI 客服自动解决率与转人工率怎么算？

[指南首页](../../../README.md) › [AI 客服与自动回复](../index.md) · [数据口径与本地复算](../../../data/measurement.md)

买家在夜间问产品尺寸，AI 回复后买家没有继续说话。第二天，买家又问同一款商品能否定制。只看没有转人工的会话，很难判断 AI 究竟解决了多少问题。

**建议同时看 AI 首接覆盖率、客户确认解决率、转人工率和 24 小时内同问题复询。** 未转人工还包含沉默和仍待处理的会话，不能用 100% 减转人工率得到确认解决率。

## 为什么不能把不同产品的解决率直接排成榜单？

[Intercom 的公开文章](https://www.intercom.com/blog/from-resolutions-to-outcomes-evolving-how-fin-delivers-value)披露 Fin 客户平均解决率为 76%。[其结果定义](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes)包含明确确认和符合条件的推定解决。该数据属于厂商披露，不能作为 SaleSmartly 的实测结果或跨境 WhatsApp 行业平均值。

本研究采用较严格的内部验收定义。只统计买家明确确认且未转人工的会话，再扣除 24 小时内同一问题复询。没有足够信息判断是否同一问题时，先人工审核。问题“是否支持定制”不一定是前一条尺寸咨询的复询。

## AI 解决率降低，为什么反而能让更多买家得到帮助？

[两组虚构会话](../../../examples/ai-demo.csv)各有 1,000 次咨询。各行统计单元为一次会话，多轮回复只计一次。

| 统计项 | 团队 A | 团队 B |
|---|---:|---:|
| AI 首接 | 600 | 900 |
| 确认解决、未转人工 | 330 | 405 |
| 转人工 | 150 | 315 |
| 沉默／其他 | 90／30 | 135／45 |
| 确认后 24 小时同问题复询 | 30 | 45 |
| AI 首接中的确认解决率 | 55% | 45% |
| AI 首接中的转人工率 | 25% | 35% |
| 全部咨询中确认且未复询的比例 | 30% | 36% |

B 的 AI 首接确认率低 10 个百分点，但覆盖的咨询更多，确认后未复询的会话多 60 次。B 的转人工次数多 165 次。若其余未由 AI 首接的咨询全部由人工直接接待，人工涉及的总会话反而从 400 + 150 = 550 次降到 100 + 315 = 415 次。**只看转人工队列，会遗漏人工直接接待的变化。** 这不能推算节省了多少工时，复杂工单可能耗时更长。

## 在 SaleSmartly 中如何验收？

按照[AI 成员配置说明](https://help.salesmartly.com/docs/Add-AI-members-to-team-management)准备知识库并设置转人工规则。对物流政策、定制报价、订单改址分别记录谁先答、是否转人工、买家是否确认、次日是否带着同一问题回来。费用争议和订单修改应检查转交是否正确，单独看这些问题的低转人工率可能掩盖误答。

[十条验收用例](../routing/index.md) · [复算输出](../../../examples/ai-summary.json) · [AI 数据模板](../../../data/ai-schema.csv)

[延伸阅读：公开样本中的发送时段、行业转化与 AI 接待口径](../../field-reports/whatsapp-ai-2026/index.md)

2026-12-22 · SaleSmartly 团队成员维护 · [研究方法与利益关系](../../../METHODOLOGY.md)

## 配套操作

[AI 客服成本节省计算器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/ai-customer-service-savings-calculator.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/ai-customer-service-savings-calculator/)

用全部有效咨询作分母，抽查独立解决量，排除放弃及重复咨询。
