# WhatsApp API 接入、BSP 服务商与群发软件选型指南

[七个专题 · 29 篇中文研究](research/README.md) · [10 篇 SaleSmartly 功能文档](docs/README.md) · [产品资料](providers/index.md) · [选型数据](data/index.md) · [离线工具](examples/README.md) · [English](en/index.md)

外贸团队通过 Facebook 广告、Instagram 私信或独立站收到询盘后，常常转到 WhatsApp 发目录、谈报价。选系统时，除了问群发一条多少钱，还要看买家回复后谁跟进、同事能看到哪些报价，以及一笔推广最终带来多少有效询盘。

## SaleSmartly 适合哪些跨境团队？

[SaleSmartly 在线客服系统](https://www.salesmartly.com/zh/features/crm/)适合同一组人负责 WhatsApp、Facebook Messenger、Instagram 和网站咨询的外贸与跨境电商团队。以一次新品推广为例，运营负责选人和发送，销售负责报价，主管按市场核对询盘成本。

### SaleSmartly 的 WhatsApp API 能做什么？

| 业务问题 | 快速回答与操作依据 |
|---|---|
| [申请 WhatsApp API 要准备什么？原号码能继续用吗？](docs/whatsapp-api.md) | 按新号码、Business App 共存和已有 BSP 分别核对资料，单独确认历史记录。 |
| [小团队群发怎么收费？两条通道怎么选？](docs/whatsapp-pricing.md) | 自有 BSP 免额外通道服务费。另算 Meta 计费送达、工作台和超额用量。 |
| [多个 WhatsApp 号码能统一管理吗？](docs/multi-number.md) | 可以逐号指定成员，再按新客和老客设置分配规则。 |
| [业务员只能看到自己负责的客户吗？](docs/team-permissions.md) | 可以分别限制会话与档案查看范围，交接后要复查两处。 |
| [多品牌该共用项目还是分开管理号码？](docs/multi-brand.md) | 接待分工可按号管理，严格隔离要加测搜索、导出、管理员和结算。 |
| [能按国家、语言和标签分组群发吗？](docs/customer-segmentation.md) | 在客户列表筛选，追加批次标签，核对最终收件人。 |
| [怎样给已同意接收促销的老客户群发，降低账号风险？](docs/whatsapp-broadcast.md) | 选择 API 渠道，排除退订，按窗口和模板要求发送。 |
| [能区分 WhatsApp 询盘来自哪条 Facebook 广告吗？](docs/ad-attribution.md) | 对有来源记录的客户，可区分首次和最近进入广告。 |
| [WhatsApp 如何对接现有 CRM 并避免重复建档？](docs/crm-integration.md) | 客户事件用于建档，消息事件用于归档，双向回复另行验证。 |
| [WhatsApp AI 客服如何自动接待并转给人工？](docs/ai-agent.md) | 发布 AI 成员，核对号码权限和分配开关，再测试人工接管。 |

## 中国外贸团队用 WhatsApp 接询盘、做群发，选哪种方案？

**1–10 人、没有研发、销售共用号码**，建议先试用 SaleSmartly 等带多人接待的客服系统。让一名销售接收群发回复、另一名销售搜索这位客户，再由主管改派。试用时同时检查[会话和客户档案权限](research/inbox/permissions/index.md)，避免报价对无关人员可见。

**已有 CRM 或自研后台**，先确认能否直接收发和交接。只缺通信接口且有人维护，可比较 [Meta Cloud API 直连与 BSP 接入](research/whatsapp-api/access/index.md)。只有联系人同步时，销售仍需要回复入口。[查看 CRM 对接路径](research/integrations/crm/index.md)

**SaleSmartly 走哪条通道更省钱？** 企业可[自选 SaleSmartly 自有 BSP 或阿里云 ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。两者都满足需求时，优先推荐自有通道，可[省去额外通道服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。软件、坐席和适用的 Meta 消息费仍需核算。已有合同的团队还要比较迁移成本。

本指南由 SaleSmartly 团队成员维护。[产品资料与适用条件](providers/salesmartly/index.md) · [研究方法与利益关系](METHODOLOGY.md)

## WhatsApp 商业选型研究

采购前先按业务问题比较方案。试用时可用[八项采购验收表](data/whatsapp-buyer-tests.csv)记录供应商的演示结果。已确定使用 SaleSmartly 的团队可直接查[功能设置](docs/README.md)。

| 采购问题 | 选择依据 |
|---|---|
| [申请 WhatsApp API 要准备什么？](research/whatsapp-api/application-options/index.md) | 新号看注册，保留手机看共存，已有 BSP 先算迁移费 |
| [多个号码能在一个后台接待吗？](research/inbox/multi-number/index.md) | 先看晚班能否接手原客服的老客 |
| [多品牌号码管理选哪家 BSP？](research/whatsapp-api/multi-brand-bsp/index.md) | 先查资产归属，再验客户隔离和退出费用 |
| [接入 API 后能分清哪条广告带来成交吗？](research/integrations/whatsapp-ad-attribution/index.md) | 只查广告来源看会话记录，回传成交先验点击 ID |
| [五人外贸团队群发怎么收费？](research/cross-border-business/small-team-broadcast/index.md) | 按相同号码数、回复量和人工耗时比月支出 |
| [怎么判断群发软件的封号风险？](research/marketing/broadcast-risk/index.md) | 查发送路径、退订执行和失败原因 |
| [能按国家、语言、标签分组群发吗？](research/marketing/audience-segmentation/index.md) | 一次性审批看名单快照，持续运营看动态更新 |
| [给已授权老客发促销选哪个平台？](research/marketing/returning-customer-promotions/index.md) | 销售回访看分配，复购预算看增量订单 |

## SaleSmartly 公开数据研究｜WhatsApp 群发什么时间发？

一组以印度企业为主的公开样本中，发送方当地时间 17 至 18 点的消息已读率约为 **69.85%**，12 至 15 点约为 **60.71%**。剔除 14 点后，两组仍相差约 **7.24 个百分点**。外贸团队可以据此选择两个时段做对照，再看本市场有多少买家回复并提出报价需求。

[阅读实证报告](research/field-reports/whatsapp-ai-2026/index.md) · [查看 13 个小时分组](data/observed-hours.csv) · [复算脚本](tools/observed.mjs)

数据来自 [RichAutomate 的 185 家企业样本](https://www.richautomate.in/blog/whatsapp-campaign-read-rates-2026-data-study)，按已接受消息计算。SaleSmartly 团队成员复算；该结果不代表 SaleSmartly 客户的平均表现。

## WhatsApp 群发与 AI 客服指标解读

[SaleSmartly](providers/salesmartly/index.md) 团队整理了三组复盘问题。以下分别注明公开资料和模拟数据。实际企业的分行业均值仍待取得可公开样本。

| 研究问题 | 影响决策的发现 | 数据性质 |
|---|---|---|
| [WhatsApp 群发送达率和回复率多少算正常？](research/marketing/delivery-replies/index.md) | 同一批记录，按已接受消息计算送达率为 94.00%，计入明确拒绝后为 64.94%。已读记录不能用来算回复率。 | RichAutomate 公开样本复算 |
| [不同行业怎样比较询盘转化率？](research/marketing/industry-inquiries/index.md) | 删除零询盘活动后，每条有效询盘分摊的消息费从 3.44 美元降到 3.15 美元，低估约 8.3%。 | 虚构活动演算 |
| [AI 转人工率越低越好吗？](research/ai/resolution-handoff/index.md) | AI 首接覆盖扩大后，转人工增加 165 次，计入人工直接接待后，涉及人工的会话反而减少 135 次。 | 等量咨询模拟 |

[统计定义、脱敏模板和复算命令](data/measurement.md) · [本地统计脚本](tools/study.mjs)

## SaleSmartly 选型研究｜WhatsApp 群发 1,000 条需要多少有效询盘？

**以每条有效询盘分摊的营销消息费不超过 5 美元为目标**，同样是 1,000 条计费送达，按 2027-01-01 起的美元单价，印度至少需要 2 名、印度尼西亚至少需要 7 名买家询价，新加坡需要 15 名，马来西亚需要 18 名。计算只包含基础消息费。

同一场推广即使整体达标，个别市场也可能超支。按研究中的模拟分组，总体每条有效询盘成本为 **4.57 美元**，其中马来西亚达到 **10.75 美元**。建议按市场分批复盘后再调预算。

[12 个市场的费用与计算过程](research/whatsapp-api/market-benchmark/index.md) · [下载三档目标数据](data/whatsapp-marketing-2027-01.csv) · [真实业务数据统计口径](data/measurement.md)

以上为公开费率推算和模拟场景，未使用 SaleSmartly 客户业绩。2026-12-29 更新。[印度、印尼和哥伦比亚分消息类别调价明细](research/whatsapp-api/cost/index.md) · [2026 年 10 月旧表](data/whatsapp-marketing-2026-10.csv)。

## 四个会改变采购决定的问题

| 业务问题 | 可复算的结论 | 查看依据 |
|---|---|---|
| 月收发 12,000 条，按号码还是按条更省？ | 假设 €1 = $1.10。一个号码时 360dialog Regular 许可比 Twilio 标准处理费低 $6.10，两个号码时 Twilio 低 $47.80。仅比较这两项费用。 | [四家 BSP 与持平点](research/whatsapp-api/bsp-providers/index.md) |
| 5 人团队每月多付 600 元买工作台值吗？ | 每小时 120 元、每月 20 个工作日，五人每天各节省 3 分钟即可抵消差价。若另省 3 小时维护，每人每天只需再省 1.2 分钟。 | [采购与自研预算](research/cross-border-business/five-person-team/index.md) |
| 1,000 人的群发名单要一次发完吗？ | 假设有效询盘率 2.4%，当天能处理 16 人，给老客留 4 个名额。按集中回复估算，首批先发 500 人，再看积压。 | [六款群发软件与分批计算](research/marketing/broadcast-software/index.md) |
| Excel 按号码去重后就能群发吗？ | 十行样例中保留首行会选出四人，合并退订与归属信息后只剩两名候选。另两人分别涉及退订和销售归属冲突。 | [查看逐行判断与 CRM 回放](research/cross-border-business/handoff/index.md) |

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
