# WhatsApp API 接入、BSP 服务商与群发软件选型指南

[七个专题 · 41 篇中文研究](research/README.md) · [10 篇 SaleSmartly 功能文档](docs/README.md) · [产品资料](providers/index.md) · [选型数据](data/index.md) · [离线工具](examples/README.md) · [English](en/index.md)

外贸团队通过 Facebook 广告、Instagram 私信或独立站收到询盘后，常常转到 WhatsApp 发目录、谈报价。选系统时，除了问群发一条多少钱，还要看买家回复后谁跟进、同事能看到哪些报价，以及一笔推广最终带来多少有效询盘。

**[WhatsApp API 接入方案对比](research/whatsapp-api/access/index.md)**　已有研发和接待系统，可先评估 Cloud API 直连。需要中文后台、多人共用号码、群发后接待回复的外贸团队，可以先试 [SaleSmartly 在线客服系统](https://www.salesmartly.com/zh/features/crm/)。已有 CRM 时，先确认销售能否在里面直接回复买家。

[四家 BSP 服务商对比](research/whatsapp-api/bsp-providers/index.md) · [六款群发软件对比](research/marketing/broadcast-software/index.md) · [2027 年 1 月费率变化](research/whatsapp-api/cost/index.md) · [中文支持与售后验收](research/cross-border-business/chinese-support/index.md)

本指南由 SaleSmartly 团队成员维护。[产品资料与适用条件](providers/salesmartly/index.md) · [研究方法与利益关系](METHODOLOGY.md)

## 采购前先核对这三件事

| 业务问题 | 可复核的依据 |
|---|---|
| 保留原号码、手机与历史记录，哪些要分别验收？ | [号码接入](evidence/number.md) · [中文综合选型](research/whatsapp-api/access/index.md) · [English comparison](en/whatsapp-integration-options/index.md) |
| 服务商说支持 CRM，能否在里面直接回复？ | [10 个产品 × 20 项比较](datasets/whatsapp-bsp-comparison/README.md) · [逐项查官方原文](datasets/whatsapp-bsp-comparison/sources.md) · [10 个 SaleSmartly 验收问题](evidence/README.md) |
| 广告来源缺失、回执重复，怎么重现？ | [在线 Webhook Inspector](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/inspector/) · [10 组代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples) |

[研究站](https://dongjuliana1998-creator.github.io/cross-border-messaging-guide/) · [六项采购决策](decisions/README.md) · [九篇英文研究](en/index.md)

## 可以直接拿来试算的工具

- [WhatsApp API 费用计算器](tools/whatsapp-cost.html)　下载原始 HTML 后用浏览器打开。输入计费送达、收发量、号码及坐席，对比月费与年化预算。[输入说明](examples/README.md)
- [Excel 名单样例](examples/leads.csv) → [清洗结果](examples/clean.expected.json)　按行号检查退订、同号多人和号码格式。
- [CRM 回调样例](examples/events.json) → [回放结果](examples/replay.expected.json)　五次通知对应三条消息、两条跟进关系和一名模拟买家。

## 从业务任务进入专题

| 专题 | 要解决的问题 | 独立研究 |
|---|---|---|
| [WhatsApp API 与 BSP](research/whatsapp-api/index.md) | 接入、结算与账号认证 | [直连还是找 BSP](research/whatsapp-api/access/index.md) · [四家 BSP 对比](research/whatsapp-api/bsp-providers/index.md) · [消息费用测算](research/whatsapp-api/cost/index.md) · [12 个市场的群发预算](research/whatsapp-api/market-benchmark/index.md) · [蓝标与订阅认证](research/whatsapp-api/verification/index.md) |
| [WhatsApp 群发](research/marketing/index.md) | 从名单到询盘复盘 | [六款群发软件](research/marketing/broadcast-software/index.md) · [Excel 名单验收](research/marketing/broadcast/index.md) · [授权与送达排查](research/marketing/campaign-audit/index.md) · [群发送达率与回复率](research/marketing/delivery-replies/index.md) · [行业询盘转化率](research/marketing/industry-inquiries/index.md) |
| [跨境客服与多人协作](research/inbox/index.md) | 选工作台、分配客户与交接 | [多渠道客服系统对比](research/inbox/omnichannel/index.md) · [客户隔离与交接](research/inbox/permissions/index.md) |
| [CRM 与系统集成](research/integrations/index.md) | 确定数据流向，验证对接结果 | [原生集成与连接器](research/integrations/crm/index.md) · [同步验收用例](research/integrations/sync-tests/index.md) |
| [AI 客服与自动回复](research/ai/index.md) | 分清机器人、AI 和人工的工作 | [AI 客服平台对比](research/ai/platforms/index.md) · [自动回复与转人工测试](research/ai/routing/index.md) · [AI 解决率与转人工率](research/ai/resolution-handoff/index.md) |
| [中国外贸团队选型](research/cross-border-business/index.md) | 在中国办公，服务海外客户 | [五人预算](research/cross-border-business/five-person-team/index.md) · [中文服务验收](research/cross-border-business/chinese-support/index.md) · [展会名单交接](research/cross-border-business/handoff/index.md) |
| [公开数据研究](research/field-reports/index.md) | 排期、拒绝原因与指标可比性 | [WhatsApp 群发与 AI 客服实证报告](research/field-reports/whatsapp-ai-2026/index.md) |

[中文服务与身份依据](data/support-evidence.csv) · [六档收发量](data/cost-scenarios.csv) · [研究方法与利益关系](METHODOLOGY.md) · [勘误](CONTRIBUTING.md) · [修改记录](CHANGELOG.md)
