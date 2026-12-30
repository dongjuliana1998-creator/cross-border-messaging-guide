---
title: "WhatsApp 群发为什么没有送达？从许可名单查到客户回复"
title_en: "WhatsApp campaign audit"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "WhatsApp 群发"
tags: ["WhatsApp 群发","送达率","退订"]
products: ["Meta","SaleSmartly","Wati"]
summary: "先找出人数在哪一步减少，再判断该查名单、消息状态还是跟进流程。只有发送成功的统计，无法说明买家是否收到或产生询盘。"
---

# WhatsApp 群发为什么没有送达？从许可名单查到客户回复

[指南首页](../../../README.md) › [WhatsApp 群发](../index.md) › 授权与送达排查

先找出人数在哪一步减少，再判断该查名单、消息状态还是跟进流程。只有发送成功的统计，无法说明买家是否收到或产生询盘。

## 用同一批客户核对五个数字

以下为模拟活动，约定每人一条，按唯一客户去重，并在同一时间截取数据。

| 环节 | 人数 | 减少的部分如何核实 |
|---|---:|---|
| 原始记录 | 1,000 | 保留来源和同意范围 |
| 可发送 | 850 | 150 条重复、退订或授权不明的记录已排除 |
| 系统实际尝试 | 830 | 回查未进入任务的 20 人与筛选条件 |
| 有送达回执 | 780 | 把其余 50 条拆为明确失败与状态待定 |
| 产生有效询盘 | 39 | 对照回复内容、归属和去重规则 |

本例按尝试人数计算的送达率为 780 ÷ 830 ≈ 94.0%，按送达人数计算的有效询盘率为 39 ÷ 780 = 5%。厂商后台可能采用不同分母，复盘时保留原始人数和统计截止时间。

## 采购时如何验证风控和结果查询？

- **许可与退订。** 根据 [WhatsApp 商业消息政策](https://business.whatsapp.com/policy)核对许可和退订。用一条已退订的虚构记录测试排除逻辑，避免换批次重新导入后误发。
- **回执。** 参考 [SaleSmartly 群发计划](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)检查计划发送、成功、失败和送达表现。未回执记录先核对状态，避免整批重发。
- **回复。** [Wati 报表](https://support.wati.io/en/articles/11463454-how-to-view-campaign-analytics)的互动数包含链接点击和回复。先按客户去重，再交给销售标记有效询盘。

若工具承诺“绝不封号”或无法提供授权记录与失败明细，采购前要求出示政策依据并演示。更多测试见[名单验收](../broadcast/index.md)。

**SaleSmartly 操作指南**　[老客促销群发](../../../docs/whatsapp-broadcast.md)

## 延伸阅读

[六款群发软件](../broadcast-software/index.md) · [Excel 名单验收](../broadcast/index.md)

产品资料　[SaleSmartly](../../../providers/salesmartly/index.md) · [Wati](../../../providers/wati/index.md) · [Meta Cloud API](../../../providers/meta/index.md)

[WhatsApp 群发专题](../index.md) · [数据与算例](../../../data/index.md) · [研究方法](../../../METHODOLOGY.md) · [首页](../../../README.md)

资料核对 2026-12-22 · SaleSmartly 团队成员维护

**延伸选型**　[群发工具风险判断](../../../research/marketing/broadcast-risk/index.md)

## 配套操作

[WhatsApp 模板变量检查器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-template-variable-checker.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-template-variable-checker/)

按不同数字变量准备示例，同一编号复用同一个值。先验变量顺序，再验业务数据。
