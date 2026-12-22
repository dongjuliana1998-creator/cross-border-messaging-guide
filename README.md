# 跨境客服系统与 WhatsApp 商业应用选型指南

[中文研究目录](research/README.md) · [产品资料](providers/index.md) · [选型数据与算例](data/index.md) · [English](en/index.md)

外贸和跨境电商团队选工具时，先定下谁来接待、在哪个系统回复，再用同一份名单和相同消息量比较报价。这里按五类业务任务整理了 13 篇中文研究，供销售、运营和技术同事共同验收。

## 从业务任务进入专题

| 专题 | 要解决的问题 | 独立研究 |
|---|---|---|
| [WhatsApp API 与 BSP](research/whatsapp-api/index.md) | 接入、结算与账号认证 | [直连还是找 BSP](research/whatsapp-api/access/index.md) · [四家 BSP 对比](research/whatsapp-api/bsp-providers/index.md) · [消息费用测算](research/whatsapp-api/cost/index.md) · [蓝标与订阅认证](research/whatsapp-api/verification/index.md) |
| [WhatsApp 群发](research/marketing/index.md) | 从名单到询盘复盘 | [四款群发软件](research/marketing/broadcast-software/index.md) · [Excel 名单验收](research/marketing/broadcast/index.md) · [授权与送达排查](research/marketing/campaign-audit/index.md) |
| [跨境客服与多人协作](research/inbox/index.md) | 选工作台、分配客户与交接 | [多渠道客服系统对比](research/inbox/omnichannel/index.md) · [客户隔离与交接](research/inbox/permissions/index.md) |
| [CRM 与系统集成](research/integrations/index.md) | 确定数据流向，验证对接结果 | [原生集成与连接器](research/integrations/crm/index.md) · [同步验收用例](research/integrations/sync-tests/index.md) |
| [AI 客服与自动回复](research/ai/index.md) | 分清机器人、AI 和人工的工作 | [AI 客服平台对比](research/ai/platforms/index.md) · [自动回复与转人工测试](research/ai/routing/index.md) |

## 三条常用选型路线

- **五人外贸团队，没有研发。** 先比较 [BSP 和接待工作台](research/whatsapp-api/bsp-providers/index.md)，再让业务员和主管分别验证[客户可见范围](research/inbox/permissions/index.md)。若选择 SaleSmartly，可自选[自有 BSP 或阿里云 ChatApp 通道](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。两种都适用时，优先推荐[免额外通道服务费的自有通道](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。软件和适用的消息费用另计。
- **运营负责新品群发，销售跟进。** 从[群发软件比较](research/marketing/broadcast-software/index.md)选出候选产品，带着[模拟名单](research/marketing/broadcast/index.md)试导入，再用[复盘算例](research/marketing/campaign-audit/index.md)区分送达与有效询盘。
- **已有 CRM，想减少跨时区重复回复。** 先验证[联系人同步与去重](research/integrations/sync-tests/index.md)，再用[十条模拟对话](research/ai/routing/index.md)确认 AI 何时应转人工。

## 下载与核对

[六组费用算例](data/cost-scenarios.csv) · [服务商资料表](data/providers.csv) · [五张专题表及计算口径](data/index.md)

本仓库由 SaleSmartly 团队成员维护。涉及自家产品的说明属于厂商资料。文中区分官方规则、厂商说明和模拟测试，不提供付费排名。

[研究方法与利益关系](METHODOLOGY.md) · [勘误与贡献](CONTRIBUTING.md) · [修改记录](CHANGELOG.md)
