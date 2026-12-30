# Facebook 和 TikTok 共用 WhatsApp 接待号，渠道业绩怎么算？

[全部决策](../README.md) · [Issue #6](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/issues/6) · [English study](../../en/whatsapp-ad-attribution/index.md) · 2026-12-30

**保留首次与最近广告两份视图，结算表按店铺和订单号只记一次成交。**

## 业务约束

两个平台刚好有相同的广告编号，买家先后点击后又直接回访。广告报表要回答谁带来新客，财务要回答实际成交金额，口径不能混用。

## 能从公开资料确认什么？

[SaleSmartly 的 TikTok 接入说明](https://help.salesmartly.com/docs/tiktok-ad/open)要求授权并关联接待号码。[广告信息说明](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07)区分首次和最近进入广告。[Meta 回调文档](https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages)可用于识别消息状态。

## 复算与反例

Facebook 与 TikTok 的广告 ID 均为 42。首次记 facebook:42，最近记 tiktok:42。订单 7 的金额 90 被重复输入两次，结果仍为一笔 90；若两次金额不同，脚本报冲突。另一组乱序回执中 M1 保留 read，M2 单独保留错误码。

在[工具仓库](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)根目录执行以下命令，使用附带的虚构数据，无需账号。

- [双广告入口与订单去重](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/ad-attribution/README.md) · `node examples/ad-attribution/index.cjs`
- [WhatsApp 乱序回执与重放](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/webhook-status/README.md) · `node examples/webhook-status/index.cjs`

## 如何选，何时改选？

只要客服能识别广告就优先试工作台的来源卡片。涉及分佣时必须能导出平台、广告标识、客户映射和订单键。不能取回稳定订单键时，暂不直接用会话报表发佣金。

## 仍需现场验收

先用受控测试联系人从两个正式广告入口各进入一次，再用普通链接进入。核实客户合并、来源缺失以及退款后的结算更正。

[资料依据与利益关系](../../METHODOLOGY.md) · 本记录为情景分析和本地逻辑验证，未在供应商生产账号实测。
