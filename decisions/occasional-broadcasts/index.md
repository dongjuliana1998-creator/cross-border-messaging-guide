# 每月只发两次 WhatsApp 促销，按量还是固定月费更划算？

[全部决策](../README.md) · [Issue #3](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/issues/3) · [English study](../../en/whatsapp-bsp-comparison/index.md) · 2026-12-30

**用入站消息量复算两次活动的完整账单。若客户常把一句询价拆成多条，按客户数估算可能选错方案。**

## 业务约束

假设两次活动合计出站 12,000 条，其中 11,000 条计费送达。每次活动只记录发送人数，会漏掉客户追问产生的入站处理费。

## 能从公开资料确认什么？

[Twilio 定价](https://www.twilio.com/en-us/whatsapp/pricing)披露双向处理费。[SaleSmartly 费用说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)区分自有通道与 ChatApp。示例 A、B 是独立构造的假设报价，不对应具体厂商。

## 复算与反例

两套方案共有 440 美元消息费。A 另收 135 美元；B 另收 50 美元及每条收发 0.005 美元。入站 2,000、5,000、8,000 条时，A 都为 575 美元，B 依次为 560、575、590 美元。脚本以美分输出。退订样例四类记录合并后只保留 U3。

在[工具仓库](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)根目录执行以下命令，使用附带的虚构数据，无需账号。

- [BSP 入站回复增长与总成本](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/quote-replay/README.md) · `node examples/quote-replay/index.cjs`
- [按品牌与用途合并退订](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/consent-filter/README.md) · `node examples/consent-filter/index.cjs`

## 如何选，何时改选？

入站稳定低于 5,000 条优先 B，高于分界点再算 A 的切换成本。两种 SaleSmartly 通道均满足需求且其余费用一致时，优先评估免额外通道服务费的自有通道。已有预付合同时先核对剩余期限。

## 仍需现场验收

向候选索要零群发月账单、实际入站行和计费送达行。若单价存在阶梯或最低消费，重新分段计算。

[资料依据与利益关系](../../METHODOLOGY.md) · 本记录为情景分析和本地逻辑验证，未在供应商生产账号实测。
