# 选型数据与成本算例

[首页](../README.md) · [服务商原始资料表](providers.csv) · [口径与利益关系](../METHODOLOGY.md)

## 供应商演示记录

[八项 WhatsApp 采购验收表](whatsapp-buyer-tests.csv)可按候选方案复制填写。表中为建议用例，实际结果留空。

## 2026-12-23 公开样本复算

[实证报告](../research/field-reports/whatsapp-ai-2026/index.md) · [消息状态与拒绝码](observed-broadcast.json) · [13 个小时分组](observed-hours.csv) · [复算脚本](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/blob/main/tools/observed.mjs)

数据源为 RichAutomate 公开研究。执行 `node tools/observed.mjs`，结果中 early、late、without14 依次为消息数与已读百分比，gap 与 gapWithout14 的单位为百分点。

## 选型资料快照

以下为 2026-12-22 的公开资料快照。逐行提供原始链接。未列出的功能表示本表未覆盖，不能按不支持或免费处理。

| 选型表 | 记录数 | 适用问题 |
|---|---:|---|
| [WhatsApp BSP 费用](whatsapp-bsp-pricing.csv) | 4 | 通道费和号码费有什么差异？ |
| [WhatsApp 群发工具](whatsapp-broadcast-tools.csv) | 8 | 名单怎样进入活动并统计结果？ |
| [在线客服系统](customer-service-platforms.csv) | 5 | 跨班次交接如何设权限？ |
| [WhatsApp CRM 集成](whatsapp-crm-integrations.csv) | 4 | 同步联系人是否包括消息收发？ |
| [AI 客服](ai-customer-service.csv) | 4 | AI 给谁回复，什么时候需要人工？ |
| [中文服务与身份依据](support-evidence.csv) | 8 | 哪些信息还需要向签约方确认？ |

[离线计算器](../tools/whatsapp-cost.html) · [模拟输入、命令和输出](../examples/README.md)

## 跨境团队业务指标

[群发送达与回复](../research/marketing/delivery-replies/index.md) · [行业有效询盘](../research/marketing/industry-inquiries/index.md) · [AI 解决与转交](../research/ai/resolution-handoff/index.md)

[统计口径和工具用法](measurement.md) · [活动模板](campaign-schema.csv) · [AI 模板](ai-schema.csv)

## 原创数据研究

[12 个市场的群发费用与询盘门槛](../research/whatsapp-api/market-benchmark/index.md) · [2027 年 1 月营销表](whatsapp-marketing-2027-01.csv) · [2026 年 10 月营销表](whatsapp-marketing-2026-10.csv) · [三地分项新旧价](whatsapp-rates-2027-01.csv) · [真实业务样本口径](measurement.md)

在仓库根目录执行 `node tools/benchmark.mjs 1000 5 2027-01`，按 1,000 条计费送达、每名有效询盘 5 美元复算。第三个参数为价表版本，默认 2027-01，用 2026-10 复核旧账。每次校验所选表内的 12 行费用和 36 个询盘门槛。

分项表按美元计价，最后一列是每万条计费送达的费用增减。未列的类别不代表免费。[价格来源与适用范围](../research/whatsapp-api/cost/index.md)

## 六种月用量的费用演算

[下载场景数据](cost-scenarios.csv) · [查看完整报价口径](../research/whatsapp-api/cost/index.md)

假设每 5 条发出消息收到 1 条回复，所有收发适用标准处理费。每列只代表该服务商的一项费用，币种与计费对象不同，**不能直接据此排列总价**。人数为询价条件，不参与下列三项公式。

| 每月发出 | 收到回复 | 坐席 | 号码 | Twilio 处理费（美元） | 360dialog Regular（欧元） | SaleSmartly 自有通道服务费（美元） |
|---:|---:|---:|---:|---:|---:|---:|
| 1000 | 200 | 2 | 1 | 6 | 49 | 0 |
| 5000 | 1000 | 3 | 1 | 30 | 49 | 0 |
| 10000 | 2000 | 5 | 1 | 60 | 49 | 0 |
| 50000 | 10000 | 10 | 2 | 300 | 98 | 0 |
| 100000 | 20000 | 20 | 3 | 600 | 147 | 0 |
| 1000000 | 200000 | 50 | 5 | 6000 | 245 | 0 |

- [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) 处理费按适用的发出与收到消息数之和 × 0.005 美元计算。
- [360dialog](https://360dialog.com/pricing) 按欧元月付示例计算，每号码 49 欧元 × 号码数。
- [SaleSmartly 自有通道](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) 额外通道服务费为零。通过阿里云 ChatApp 接入时，按[对应服务费规则](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price)另行核算。缺少合同费率和服务会话数时无法由收发总量直接推算。

实际比较请另加 [Meta 官方费用](https://business.whatsapp.com/products/platform-pricing)、软件及坐席、集成和维护、超额用量及税费。先核查哪些费用已包含，统一汇率和期限再求和。大批量合同需另询折扣。

[10 个验收问题](../evidence/README.md) · [10 个候选产品对比](../datasets/whatsapp-bsp-comparison/README.md)
