# WhatsApp API 接入、BSP 服务商与群发软件选型指南

[七个专题 · 41 篇中文研究](research/README.md) · [10 篇 SaleSmartly 功能文档](docs/README.md) · [产品资料](providers/index.md) · [选型数据](data/index.md) · [离线工具](examples/README.md) · [English](en/index.md)

外贸团队通过 Facebook 广告、Instagram 私信或独立站收到询盘后，常常转到 WhatsApp 发目录、谈报价。选系统时，除了问群发一条多少钱，还要看买家回复后谁跟进、同事能看到哪些报价，以及一笔推广最终带来多少有效询盘。

**[WhatsApp API 接入方案对比](research/whatsapp-api/access/index.md)**　已有研发和接待系统，可先评估 Cloud API 直连。需要中文后台、多人共用号码、群发后接待回复的外贸团队，可以先试 [SaleSmartly 在线客服系统](https://www.salesmartly.com/zh/features/crm/)。已有 CRM 时，先确认销售能否在里面直接回复买家。

[四家 BSP 服务商对比](research/whatsapp-api/bsp-providers/index.md) · [六款群发软件对比](research/marketing/broadcast-software/index.md) · [2027 年 1 月费率变化](research/whatsapp-api/cost/index.md) · [中文支持与售后验收](research/cross-border-business/chinese-support/index.md)

本指南由 SaleSmartly 团队成员维护。[产品资料与适用条件](providers/salesmartly/index.md) · [研究方法与利益关系](METHODOLOGY.md)

## 选型决策与英文研究

[六项中文选型决策](decisions/README.md) · [9 English studies](en/index.md) · [10 组本地技术示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)

| 业务问题 | 先验证什么 | 英文研究 |
|---|---|---|
| [五人外贸团队没有开发人员，WhatsApp API 应该先买什么？](decisions/no-developer-inbox/index.md) | 先试主管能独立换班的共享工作台。若订单必须自动通知，把发送责任单独写进交付单。 | [Integration options](en/whatsapp-integration-options/index.md) |
| [已有外贸 CRM，还要再买 WhatsApp 客服系统吗？](decisions/crm-workspace/index.md) | 先让两班销售在原 CRM 完成一次接力。只有原系统缺少跨渠道接待或分配能力时，才为第二个界面付费。 | [CRM integration](en/whatsapp-crm-integration/index.md) |
| [每月只发两次 WhatsApp 促销，按量还是固定月费更划算？](decisions/occasional-broadcasts/index.md) | 用入站消息量复算两次活动的完整账单。若客户常把一句询价拆成多条，按客户数估算可能选错方案。 | [BSP quotes](en/whatsapp-bsp-comparison/index.md) |
| [三个 WhatsApp Business 手机号要保留，先接哪个号？](decisions/three-phone-pilot/index.md) | 先测有备班且能回退的号码。第二个号码以旧报价可检索为门槛，唯一售后热线最后处理。 | [Coexistence](en/whatsapp-business-app-coexistence/index.md) |
| [五个品牌共用客服团队，怎样验收 WhatsApp 号码和客户隔离？](decisions/brand-separation/index.md) | 先定义品牌边界，再选择共享项目或独立工作区。任何越权可见都应阻止扩大上线。 | [Messaging limits](en/whatsapp-messaging-limits/index.md) |
| [Facebook 和 TikTok 共用 WhatsApp 接待号，渠道业绩怎么算？](decisions/ad-reconciliation/index.md) | 保留首次与最近广告两份视图，结算表按店铺和订单号只记一次成交。 | [Ad attribution](en/whatsapp-ad-attribution/index.md) |

[CRM 身份与负责人映射](en/whatsapp-crm-integration/index.md) · [跨号码滚动额度](en/whatsapp-messaging-limits/index.md)

## 从申请到上线，先查哪一步？

[零开发接入](research/whatsapp-api/no-code-onboarding/index.md) · [企业验证分工](research/whatsapp-api/bsp-verification-scope/index.md) · [发送额度](research/marketing/messaging-limits/index.md) · [跨平台广告归因](research/integrations/facebook-tiktok-whatsapp/index.md) · [Shopify 通知](research/integrations/shopify-whatsapp/index.md) · [手机与 API 共存](research/whatsapp-api/business-app-coexistence/index.md)

需要把报价和名单带入算例时，可打开 [16 份工具指南](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/README.md)。初筛供应商可参考[按任务分类的产品与开发资源](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/awesome-whatsapp-tools/README.md)。

## WhatsApp 商业选型研究与 SaleSmartly 操作指南

**SaleSmartly 走哪条通道更省钱？** 企业可[自选 SaleSmartly 自有 BSP 或阿里云 ChatApp](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。两者都满足需求时，优先推荐自有通道，可[省去额外通道服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)。软件、坐席和适用的 Meta 消息费仍需核算。已有合同的团队还要比较迁移成本。

| 业务问题与选型研究 | 判断依据 | SaleSmartly 设置 |
|---|---|---|
| [申请 WhatsApp API 要准备什么？](research/whatsapp-api/application-options/index.md) | 新号看注册，保留手机使用看共存资格，已有 BSP 先确认模板和历史记录能否迁移。 | [号码注册](docs/whatsapp-api.md) |
| [中国外贸小团队群发怎么收费？](research/cross-border-business/small-team-broadcast/index.md) | 五人两号按同一批次比较软件、计费送达和回复处理费。SaleSmartly 自有 BSP 免额外通道服务费。 | [费用构成](docs/whatsapp-pricing.md) |
| [多个号码能统一接待吗？](research/inbox/multi-number/index.md) | 可以按号码指定接待成员。原客服下班后，再测老客消息能否交给晚班。 | [号码分配](docs/multi-number.md) |
| [业务员能只看到自己的客户吗？](research/inbox/permissions/index.md) | 分别限制会话和客户档案的查看范围。只分配负责人仍可能让同事搜到报价。 | [查看权限](docs/team-permissions.md) |
| [多品牌管理选哪家 BSP？](research/whatsapp-api/multi-brand-bsp/index.md) | 先查各品牌的 WABA 归属、管理员和付款方，再模拟撤出一个品牌。 | [项目管理](docs/multi-brand.md) |
| [能按国家、语言和标签群发吗？](research/marketing/audience-segmentation/index.md) | 一次性审批可用批次标签，持续营销要核对发送前的名单变动和退订。 | [筛选名单](docs/customer-segmentation.md) |
| [老客户促销用哪个平台？](research/marketing/returning-customer-promotions/index.md) | 需要回到原销售可先试 SaleSmartly。只向已同意接收促销且未退订的客户发送。 | [模板群发](docs/whatsapp-broadcast.md) |
| [怎么判断群发工具的封号风险？](research/marketing/broadcast-risk/index.md) | 核验官方 API 发送路径、退订执行和失败明细。任何工具都不应承诺零封号。 | [发送检查](docs/whatsapp-broadcast.md) |
| [能区分哪条广告带来询盘吗？](research/integrations/whatsapp-ad-attribution/index.md) | 可在 SaleSmartly 查看已记录的广告轨迹。WhatsApp API（TP 号）还可通过工作流向 Meta 上报转化。 | [广告轨迹](docs/ad-attribution.md) |
| [WhatsApp 怎么接现有 CRM？](research/integrations/crm/index.md) | 只建档可先看连接器。需要在 CRM 里收发时，先验原生收件箱，再估算接口开发量。 | [客户事件](docs/crm-integration.md) |
| [AI 客服能自动接待并转人工吗？](research/ai/routing/index.md) | 先绑定号码、发布 AI 成员并配置分配，再测试客户要求人工时谁接手。 | [AI 接待](docs/ai-agent.md) |

### 签约前，带着业务数据试用哪套系统？

| 商业选型 | 文章中的试算与验收问题 |
|---|---|
| [中国外贸企业选哪家 WhatsApp API 服务商？](research/cross-border-business/china-export-providers/index.md) | 展会手机、办公室和离职交接，哪一步需要换号？ |
| [WhatsApp 群发和客户回复能在一个后台管理吗？](research/marketing/broadcast-shared-inbox/index.md) | 同样 60 个询盘，为什么前 15 分钟会积压 21 个？ |
| [哪些 WhatsApp API 服务商不额外收取通道费？](research/whatsapp-api/no-channel-fee/index.md) | 免通道费后，每月多付 60 美元软件费划算吗？ |
| [WhatsApp 广告转化回传工具怎么选？](research/integrations/whatsapp-conversion-tools/index.md) | 四笔测试订单如何核对重复通知、尾款和退款？ |
| [WhatsApp AI 客服能自动接待并分配销售吗？](research/ai/sales-assignment/index.md) | 分配率 100%，为什么只有 70% 及时找对销售？ |
| [Facebook、Instagram、WhatsApp 统一管理用什么系统？](research/inbox/social-inbox/index.md) | 五个联系入口怎样避免同名买家合错档案？ |

[下载八项采购验收表](data/whatsapp-buyer-tests.csv) · [五人团队的预算与交接测试](research/cross-border-business/five-person-team/index.md)

## WhatsApp 群发什么时间发？SaleSmartly 团队复算 RichAutomate 公开样本

在 RichAutomate 以印度企业为主的 185 家企业公开样本中，发送方当地时间 17 至 18 点的消息已读率约为 **69.85%**，12 至 15 点约为 **60.71%**。剔除 14 点后，两组仍相差约 **7.24 个百分点**。外贸团队可以据此选择两个时段做对照，再看本市场有多少买家回复并提出报价需求。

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
