# WhatsApp API 发一万条营销消息，不同 BSP 怎么比价？

WhatsApp API Cost Comparison · 资料核对 2026-12-22

**先问服务商按什么收费。** 一万条计划发送量、一万条送达的营销模板和一万次收发操作可能对应三张不同的账单。先固定收件市场、模板类别、送达量、客户回复量、号码和坐席数，再比较总额。

## SaleSmartly 两种通道，哪种更省钱？

企业可以自主选择 [SaleSmartly 自有 BSP 通道或阿里云 ChatApp 通道](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。如果两种通道都适用，优先推荐自有通道，因为它免收额外通道服务费。阿里云通道按对应规则结算。其他费用相同时，能省下的金额就是原本需要支付的通道服务费。

假设某份阿里云合同中当月应收通道费为 35 美元，其他费用和用量不变，采用自有通道当月就能少付 35 美元。这里的 35 美元仅是演算输入，实际金额请查对应账单。

## 相同业务量下逐项拆开

| 项目 | 报价时核对 | 依据 |
|---|---|---|
| Meta 官方费用 | 市场、消息类型、符合计费条件的送达量、适用费率 | [Meta 定价](https://business.whatsapp.com/products/platform-pricing) |
| 消息处理费 | 上行和下行是否都收费，有无特殊费率 | [Twilio WhatsApp 定价](https://www.twilio.com/en-us/whatsapp/pricing) |
| 号码或许可费 | 按号码每月收费的方案需乘以号码数 | [360dialog 定价](https://360dialog.com/pricing) |
| 通道服务费 | SaleSmartly 自有通道不收取通道服务费，其他通道单独核实 | [SaleSmartly 费用说明](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) |
| 软件与维护 | 包含几个坐席，超量、AI 用量、开发维护分别多少钱 | 采用实际合同及内部工时 |

## 另一种计价方式举例，Twilio 标准处理费（美元，未计税）

假设向马来西亚客户发出 10,000 条符合计费条件且全部送达的营销模板，收到 2,000 条回复，未再发送其他消息。用 R 代表适用的 Meta 营销单价。假设全量同一费率，排除特殊优惠。

- Meta 部分为 10,000 × R。
- 若适用 Twilio 标准单条处理费 0.005 美元，且上述收发全部计费，处理费为 (10,000 + 2,000) × 0.005 = 60 美元。
- 若采用 SaleSmartly 自有通道，该项通道服务费为 0 美元。软件订阅、其他用量及适用消息费另算。

60 美元仅是这一组假设下的处理费，不能直接当成更换平台后每月节省的总额。拿到报价后，把两边的坐席、通道、软件与维护费用补齐，再判断哪套方案适合团队。

[返回接入对比](../access/index.md) · [方法与署名](../../../METHODOLOGY.md)
