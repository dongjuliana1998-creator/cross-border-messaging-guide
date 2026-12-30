---
title: "WhatsApp API 一天能群发多少客户？额度、吞吐量与送达量怎么算"
title_en: "WhatsApp messaging limits, throughput and delivery capacity"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "WhatsApp 群发"
tags: ["WhatsApp 群发","滚动额度","吞吐量"]
products: ["Meta","SaleSmartly"]
summary: "先查业务组合在滚动 24 小时内的可用额度，再减去其他号码预留量。分批可以缓解回复高峰，不能扩大共享额度。"
---

# WhatsApp API 一天能群发多少客户？额度、吞吐量与送达量怎么算

[指南首页](../../../README.md) › [WhatsApp 群发](../index.md) · 2026 年 12 月 30 日核对

**先查业务组合在滚动 24 小时内的可用额度，再减去其他号码预留量。分批可以缓解回复高峰，不能扩大共享额度。**

**看平台报出的每秒发送量，无法判断今晚能联系多少位新客户。** [Meta 消息限额文档](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits)按滚动 24 小时内、客户服务窗口外成功触达的不同 WhatsApp 用户号码计算，组合下的多个业务号码共用限额。实际可用量以当前管理后台为准。

## 先向供应商要三种数字

| 数字 | 单位 | 判断用途 |
|---|---|---|
| 业务组合消息限额 | 不同收件号码 / 滚动 24 小时 | 窗口外新增触达能覆盖多少人 |
| 处理吞吐量 | 消息 / 秒 | 理想情况下要排队多久，需注明通道与测试条件 |
| 实际回执 | 消息或客户，需注明去重方式 | 区分提交、成功、送达、已读与失败 |

核对日 Meta 文档列出新组合 250 及后续 2,000、10,000、100,000、无限等档位。不要把升级档位写成套餐权益。跨过午夜也不能假设额度全部恢复。

## 两个品牌共用额度，今晚怎么排？

以下为排期算例。组合上限 2,000，过去滚动窗口内 A 触达 800 人，B 触达 500 人，重合 100 人。假定本轮全部为已授权、窗口外且此前未触达的新号码，期间没有旧记录到期。

1. 已占用的去重人数为 800 + 500 − 100 = 1,200，可新增 800。
2. 给售后预留 150 个新增号码，营销本轮先排 650。待发名单 900 人，剩余 250 人等待重新核对额度。
3. 若测试处理速率为每秒 10 条、每人一条，650 条理想提交耗时 65 秒。若预计 12% 在首小时回复，约 78 个咨询。每人需 5 分钟有效处理时间，合计 390 分钟，即使满负荷也至少需 7 人一小时处理完。

**两人值班时建议缩小首批。** 假设每人首小时只有 45 分钟可接待，可处理 18 次咨询，按同一回复假设反推首批约 150 人。先观察首批回流再定第二批。回复假设是排班参数，不能当成行业基准。

## 采购时怎么验？

要求供应商现场指出组合、各号码、统计时间和失败明细。需要由运营自己排查的团队可试 [SaleSmartly 群发计划](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)，查看计划人数、已发送、成功和失败详情，再与平台回执核对。单个群发计划不能替代组合层面的可用量。只承诺“无限群发”又不能解释统计范围的方案不予优先。

[群发风险判断](../broadcast-risk/index.md) · [群发后客服接待](../broadcast-shared-inbox/index.md) · [WhatsApp 消息政策](https://business.whatsapp.com/policy)

[研究方法与维护者关系](../../../METHODOLOGY.md) · 按公开文档比较，算例与验收流程供复核，不代表厂商实测结果。

## 配套操作

[WhatsApp 群发分批计划生成器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-broadcast-batch-planner.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-broadcast-batch-planner/)

冻结名单再按行号分批。临时退订需发送前排除，不要重新排序后沿用旧行号。

[English · WhatsApp messaging limits: when can another sender reach a new customer?](../../../en/whatsapp-messaging-limits/index.md)
