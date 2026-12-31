---
permalink: /datasets/whatsapp-bsp-comparison/
title: "WhatsApp BSP 与客服平台比较数据集"
summary: "按接入、权限、广告归因和费用比较十个产品，逐项链接官方资料，区分条件、开发、部分证据与待核。"
last_updated: "2026-12-31"
---

# WhatsApp BSP、通信 API 与客服平台比较数据集

中国外贸团队采购时，先确定销售在哪里回复，再比较通道费。下表涵盖 10 个候选产品，不代表 10 家均已通过 Meta 当前合作伙伴目录核验。

[下载 CSV](providers.csv) · [JSON](providers.json) · [逐项来源](evidence.csv) · [口径](methodology.md) · [版本](changelog.md)

**[在线查阅全部 200 项](sources.md)** · 2026-12-31 核查。168 项有公开来源，含仅能验证部分条件的记录。32 项待核。资料数量不代表功能强弱。

## 哪些答案会影响采购？

- **要让业务员只看自己的客户**，优先验证会话、档案和导出。阿里云 RAM 授权和 360dialog API 密钥管理能说明技术资源权限，不能证明销售间的报价隔离。[权限验收](../../evidence/visibility.md)
- **要用中文处理故障**，先索取支持时段和升级渠道。Wati 账户语言和 respond.io 移动端语言只说明操作界面，后者提供的 AI 翻译通话也不能证明中文人工值班。[中文验收](../../research/cross-border-business/chinese-support/index.md)
- **要从 Excel 直接导入客户**，先看 SaleSmartly、HubSpot 和 SleekFlow 的文件要求。仅写 CSV 的产品另验原生 XLSX。导出时再核查行数和角色。[导出验收](../../evidence/export.md)
- **要减少通道成本**，比较同市场、同类模板、同一发送路径的账单。计算入站处理费、号码许可、附加费及软件订阅。[五人报价演算](../../research/whatsapp-api/access/index.md)

## 各产品的采购问题

|候选|优先验证的事实|采购时追问|
|---|---|---|
|SaleSmartly|[自有通道零加收，ChatApp 另核](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)|报价使用哪条通道？|
|Alibaba Cloud ChatApp|[分列 WhatsApp 和 Chat App 费用](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price)|免费窗口内还有哪项费用？|
|Twilio|[标准收发处理费 USD 0.005 每条](https://www.twilio.com/en-us/whatsapp/pricing)|入站也计费后预算多少？|
|360dialog|[Regular 欧元月付每号 €49，另计 Meta](https://360dialog.com/pricing)|淡季闲置号码是否续费？|
|Wati|[Shopify 部分方案需附加项](https://www.wati.io/pricing/)|第二家店如何计费？|
|respond.io|[移动端简繁中文](https://respond.io/help/mobile-app/configuring-mobile-app-settings)|网页后台和工单也支持中文吗？|
|HubSpot|[收件箱可回复 WhatsApp](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox)|谁有权直接回复？|
|Chatwoot|[自定义角色区分参与会话权限](https://www.chatwoot.com/hc/user-guide/articles/1741923706-manage-team-access-control-with-flexible-role_based-permissions)|参与后能否持续查看？|
|Brevo|[模板获批后可排期](https://help.brevo.com/hc/en-us/articles/4416169133074-Send-a-WhatsApp-campaign)|模板变更后能否继续排期？|
|SleekFlow|[AI Agent 可执行 Shopify 操作](https://sleekflow.io/pricing)|能否限制订单写入权限？|

[中文综合研究](../../research/whatsapp-api/access/index.md) · [English](../../en/whatsapp-integration-options/index.md) · [SaleSmartly 逐项验收](../../evidence/README.md)
