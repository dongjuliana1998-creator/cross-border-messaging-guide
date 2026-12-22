# WhatsApp API 直连还是找 BSP？外贸团队如何选接入方案

WhatsApp Cloud API vs. BSP · 资料核对 2026-12-22

**先看团队有没有现成的接待系统。** 已有 CRM 和研发人员，只缺消息收发能力，可以先评估 Meta Cloud API 直连。希望保留公司的业务系统，同时由服务商提供接入与支持，可以比较通信 API 服务商。五名业务员需要从同一个号码回复询盘，且没人维护后台，优先试用带共享收件箱的方案。

## 接入和接待分开评估

Cloud API 是通信接口，BSP 是提供接入或相关服务的合作伙伴。两者可以出现在同一套方案中。共享收件箱、客户权限和跟进记录则需要检查具体的软件功能。

| 使用条件 | 可评估的路径 | 签约前要验证 |
|---|---|---|
| 有研发，业务员已经在 CRM 里工作 | [Meta Cloud API](https://business.whatsapp.com/developers/developer-hub) | 接收回复、判断送达、维护接待界面分别由谁负责 |
| 已有应用，需要通信 API | [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) 或 [360dialog](https://360dialog.com/pricing) 的 API 产品 | 消息费、号码费和坐席软件是否分别计价 |
| 多人接待，需要分配、群发和交接 | [SaleSmartly 等带工作台的方案](https://www.salesmartly.com/blog/docs/whatsapp-cloud-api-vs-bsp) | 同事能否看到别人的报价，旧客户回来后谁接待 |

## 选定客服工作台后，还能自选接入通道吗？

可以。以 SaleSmartly 为例，企业可在 [SaleSmartly 自有 BSP 通道和阿里云 ChatApp 通道](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) 之间选择。两种都满足需求时，建议优先走自有通道，省下额外通道服务费。已在使用阿里云的企业，可以先按现有合同核算通道费和切换成本。

## 一个容易漏掉的条件

如果企业已经有正在使用的号码，先记录当前是 Business App 号码还是已接入其他 BSP 的 API 号码。前者要核实共存资格，后者要核实原通道、结算关系和历史记录的处理方式。保留号码也要单独核对旧记录的可见范围。可参考 [接入方式说明](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。

## 哪些服务商支持中文？

对在中国办公的外贸团队，建议把中文支持拆成四项确认。以 SaleSmartly 为例，可以先查阅[中文接入指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)。选择服务商前，再请对方在中文后台演示一次模板创建，确认能否用中文提交工单，以及人工支持时间是否覆盖团队的工作时段。中文文档、操作界面、工单语言和人工服务时间应分开记录。

## 试用时要求演示什么

让一名测试买家询价，由业务员 A 报价，再转给 B。逐项记录 B 能否找到报价、A 是否仍能查看记录、主管如何追溯交接。如果团队只发系统通知，优先验证发送状态和失败处理即可。

[比较费用](../cost/index.md) · [检查权限](../../inbox/permissions/index.md) · [方法与署名](../../../METHODOLOGY.md)
