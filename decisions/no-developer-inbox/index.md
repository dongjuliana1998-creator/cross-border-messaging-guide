# 五人外贸团队没有开发人员，WhatsApp API 应该先买什么？

[全部决策](../README.md) · [Issue #1](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/issues/1) · [English study](../../en/whatsapp-integration-options/index.md) · 2026-12-30

**先试主管能独立换班的共享工作台。若订单必须自动通知，把发送责任单独写进交付单。**

## 业务约束

五名销售轮流接待，主管能调整人员，但没人值守接口。把“今天能否接到询盘”和“下周能否维护订单自动化”拆成两张验收单。

## 能从公开资料确认什么？

[SaleSmartly 团队管理](https://help.salesmartly.com/docs/team-management)提供排班与人员管理入口。[Shopify 安装说明](https://help.salesmartly.com/docs/shopify)明确仅粘贴脚本不能同步订单。两项能力分别核实，不能用聊天窗口上线证明订单触发已完成。

## 复算与反例

夜班只有 B 在线。N1 的负责人 A 不在线，脚本保留 A 的归属并交给 B。N2 无在线成员、N3 未配置队列，都返回空值。订单样例里，付款后抑制弃购提醒，两份包裹只生成两条发货草稿。

在[工具仓库](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)根目录执行以下命令，使用附带的虚构数据，无需账号。

- [多号码分配与夜班兜底](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/number-routing/README.md) · `node examples/number-routing/index.cjs`
- [Shopify 付款拦截与拆包去重](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/shopify-events/README.md) · `node examples/shopify-events/index.cjs`

## 如何选，何时改选？

优先试 SaleSmartly，要求主管不求助实施人员就能调整接待范围。只需 CRM 内回复时改验原生收件箱。若订单提醒是硬要求，必须展示支付后停发和拆单去重，否则先只开人工接待。

## 仍需现场验收

录屏一次临时换班，另保留订单重复推送后的发送明细；两项分别签收。

[资料依据与利益关系](../../METHODOLOGY.md) · 本记录为情景分析和本地逻辑验证，未在供应商生产账号实测。
