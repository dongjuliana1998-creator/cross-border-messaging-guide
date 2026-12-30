# 已有外贸 CRM，还要再买 WhatsApp 客服系统吗？

[全部决策](../README.md) · [Issue #2](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/issues/2) · [English study](../../en/whatsapp-crm-integration/index.md) · 2026-12-30

**先让两班销售在原 CRM 完成一次接力。只有原系统缺少跨渠道接待或分配能力时，才为第二个界面付费。**

## 业务约束

假设主管希望 CRM 持有销售归属，夜班只负责临时回复。企业同时经营两个品牌，允许同一买家分别询价。判断第二套系统是否值得买，要先明确哪边拥有客户主记录。

## 能从公开资料确认什么？

[HubSpot 收件箱](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox)列出适用订阅。[SaleSmartly Webhook](https://help.salesmartly.com/docs/webhook-use)核对日注明 Max 版；[API 说明](https://help.salesmartly.com/docs/api-use)需要另行核实出站操作。事件通知只证实一条数据传输路径。

## 复算与反例

四条输入包含一次重放。按品牌与买家建档后得到两份档案、三条有效消息。夜班 Bo 回复后，A 品牌档案仍归 Lin。权限测试另外发现一处旧负责人可读档案、一处主管访问未测试。

在[工具仓库](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)根目录执行以下命令，使用附带的虚构数据，无需账号。

- [CRM 建档与跨品牌去重](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/crm-upsert/README.md) · `node examples/crm-upsert/index.cjs`
- [会话与档案权限差异检查](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/visibility-audit/README.md) · `node examples/visibility-audit/index.cjs`

## 如何选，何时改选？

若原 CRM 能查历史、回复和审计转派，优先复用。只差建档可先试连接器；要把多个渠道统一分给客服，再比较共享工作台的订阅、集成和维护费用。

## 仍需现场验收

让供应商从 CRM 内发起一次回复，提供消息 ID、失败原因和重试结果。只展示成功建档不能通过双向验收。

[资料依据与利益关系](../../METHODOLOGY.md) · 本记录为情景分析和本地逻辑验证，未在供应商生产账号实测。
