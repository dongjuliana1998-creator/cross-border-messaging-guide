---
title: "WhatsApp Business 手机端与 API 同号共存，哪些服务商值得选？"
title_en: "WhatsApp Business App and API coexistence: provider and exit checklist"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp Business App","共存","历史消息"]
products: ["SaleSmartly","respond.io","360dialog"]
summary: "保留手机收发、导入历史和继续使用关联设备是三项不同要求。先选一部非关键业务手机验证共存与退出，再决定是否扩大。"
---

# WhatsApp Business 手机端与 API 同号共存，哪些服务商值得选？

[指南首页](../../../README.md) › [WhatsApp API 与 BSP](../index.md) · 2026 年 12 月 30 日核对

**保留手机收发、导入历史和继续使用关联设备是三项不同要求。先选一部非关键业务手机验证共存与退出，再决定是否扩大。**

**中国外贸团队需要保留手机，同时在中文工作台多人接待，先试 SaleSmartly 的商业号共存入口。** 如果既有系统只缺 API 通道，可对照 360dialog；已在使用 respond.io 时，先核对其历史导入边界。共存资格按号码核实，不能按品牌一次批准所有号码。

## 先辨认号码现状

- **正在使用 WhatsApp Business App**：保留手机登录，不先删除账号，逐号检查共存资格和管理员权限。
- **已经在其他 BSP 做过共存**：[SaleSmartly 共存说明](https://help.salesmartly.com/docs/wa-coexistence)提示可能无法接入。先让两方确认退出与重新授权条件，再排停机窗口。
- **原本就是 API 号码**：先看[已有 BSP 号码接入](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)，不要把多服务商对话路由与手机共存混在同一项报价里。

## 哪些资料能直接用于采购？

| 候选 | 已公开的范围 | 决策分界 |
|---|---|---|
| [SaleSmartly](https://help.salesmartly.com/docs/wa-coexistence) | 支持的手机新消息可同步，工作台发送的支持消息可在手机显示；关联设备需重新连接 | 适合保留手机并由办公室分担接待。依赖原设备或特殊消息类型的业务先试 |
| [respond.io](https://respond.io/help/whatsapp/whatsapp-coexistence) | 核对日文档标明不支持导入联系人及历史消息 | 如需在新后台检索旧报价，必须另有归档方案 |
| [360dialog](https://docs.360dialog.com/docs/resources/phone-numbers/coexistence) | 文档列出共存及伴随设备规则 | 适合已有应用的团队评估接入。另向收件箱供应商核实历史如何呈现 |

## 一个号码先跑四次测试

1. **旧记录**：连接前在手机保留一条测试报价 A。连接后分别搜索手机与工作台，记录能否找到、能看到多早。
2. **新会话**：客户发 B，手机回 C，工作台回 D。两侧分别记录出现次数、发送端标识，核对自动回复有没有抢答。
3. **跨窗**：客户周一 10 点最后来信，销售周二 9 点主动从手机回复。周二 11 点仍未收到新来信，不能据此把 API 自由回复窗口续到周三。核对获批模板路径。
4. **退出演练**：在测试号码上先停自动化、记录未结询盘和账单，确认手机“设置 → 账号 → 商业平台”的断开入口。实际解除后验证手机收发与工作台停用，并单独确认订阅是否取消。

**哪种情况建议暂缓？** 主手机长期无人维护、必须完整迁移历史却没有验证结果、原设备无法重新绑定时，先保留原流程。帮助中心提示主设备长期不活跃可能导致断开，建议明确保管人和交接日。

[多号码接待](../../inbox/multi-number/index.md) · [共用号码的客户权限](../../inbox/permissions/index.md)

[研究方法与维护者关系](../../../METHODOLOGY.md) · 按公开文档比较，算例与验收流程供复核，不代表厂商实测结果。

## 配套操作

[WhatsApp 24 小时客服窗口倒计时：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-24-hour-window.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-24-hour-window/)

从客户最后一条入站消息算经过的 24 小时。客服主动回复不会重置。

[English · WhatsApp Business App coexistence: a three-number pilot before migration](../../../en/whatsapp-business-app-coexistence/index.md)
