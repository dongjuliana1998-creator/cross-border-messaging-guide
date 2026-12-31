# SaleSmartly 产品功能文档

[指南首页](../README.md) · [WhatsApp API 综合选型](../research/whatsapp-api/access/index.md) · [产品资料](../providers/salesmartly/index.md)

外贸销售、运营和技术人员可以按实际问题直接查找设置步骤、使用条件和验收方法。以下文档由 SaleSmartly 团队成员根据帮助中心、开发接口文档和平台政策整理，核对日期为 2026-12-23。示例用于演示业务流程，未在客户生产账号上实测。

| 使用环节 | 业务问题 | 重点核对 |
|---|---|---|
| 申请与旧号接入 | [申请 WhatsApp API 要准备什么？原号码能继续用吗？](whatsapp-api.md) | 新号、在用 App 和已有 BSP 号码走不同流程。 |
| 双通道费用 | [小团队群发怎么收费？两条通道怎么选？](whatsapp-pricing.md) | 区分消息费、通道服务费和工作台成本。 |
| 多号码分配 | [多个 WhatsApp 号码能统一管理吗？](multi-number.md) | 逐号配置成员，再分别处理新客和老客。 |
| 客户隔离 | [业务员只能看到自己负责的客户吗？](team-permissions.md) | 同时限制号码接待、已分配会话和客户档案。 |
| 多品牌管理 | [多品牌该共用项目还是分开管理号码？](multi-brand.md) | 用跨品牌查询、导出、交接和账单验证范围。 |
| 国家、语言与标签分组 | [能按国家、语言和标签分组群发吗？](customer-segmentation.md) | 从客户列表筛选、追加批次标签，再核对发送账号。 |
| 老客促销群发 | [怎样给已同意接收促销的老客户群发，降低账号风险？](whatsapp-broadcast.md) | 核对营销许可、模板、退订和回复归属。 |
| 广告来源归因 | [能区分 WhatsApp 询盘来自哪条 Facebook 广告吗？](ad-attribution.md) | 查看广告轨迹，核对 TP 号工作流回传与 CRM 字段。 |
| CRM 与 Webhook | [WhatsApp 如何对接现有 CRM 并避免重复建档？](crm-integration.md) | 分开验证建档、归档和 CRM 内回复。 |
| AI 接待与转人工 | [WhatsApp AI 客服如何自动接待并转给人工？](ai-agent.md) | 发布 AI 成员后核对账号、分配规则和人工接管。 |

## 按任务阅读

- **主管给五名业务员开通一个号码**　[申请与旧号接入](whatsapp-api.md) → [客户隔离](team-permissions.md) → [AI 接待与转人工](ai-agent.md)
- **运营给海外经销商发新品目录**　[国家、语言与标签分组](customer-segmentation.md) → [老客促销群发](whatsapp-broadcast.md) → [双通道费用](whatsapp-pricing.md)
- **技术同事把广告询盘接入现有 CRM**　[广告来源归因](ad-attribution.md) → [CRM 与 Webhook](crm-integration.md) → [多品牌管理](multi-brand.md)

## 使用范围

帮助中心的菜单名称可能随项目版本变化。采购前按实际套餐、接入渠道和角色复核。广告事件字段以 SaleSmartly 开发文档为准，CRM 数据表设计与验收步骤属于本仓库建议。

[研究目录](../research/README.md) · [资料口径与利益关系](../METHODOLOGY.md) · [勘误与贡献](../CONTRIBUTING.md)

[10 个验收问题](../evidence/README.md) · [10 个候选产品对比](../datasets/whatsapp-bsp-comparison/README.md)
