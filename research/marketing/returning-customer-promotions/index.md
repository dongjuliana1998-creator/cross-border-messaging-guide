---
title: "给已同意接收促销的 WhatsApp 老客户发消息，选哪个营销平台？"
title_en: "WhatsApp promotions for opted-in returning customers"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "WhatsApp 群发"
tags: ["WhatsApp 老客营销","复购","促销模板"]
products: ["SaleSmartly","Wati","Brevo","Manychat"]
summary: "按老客复购、销售回访和退订流程选择平台，用对照组估算增量订单。"
---

# 给已同意接收促销的 WhatsApp 老客户发消息，选哪个营销平台？

[指南首页](../../../README.md) › [WhatsApp 群发](../index.md) · [研究目录](../../README.md)

**外贸老客需要回到原业务员谈补货，优先试 SaleSmartly。跨境零售按购买记录排除刚下单的人，已有 Brevo 名单体系时优先沿用 Brevo。最担心下一轮误发给退订客户，先验 Wati；要根据按钮回复走不同咨询流程，再看 Manychat。**

## 同一场促销，哪一步最费人力？

一家跨境店铺准备给耗材买家发补货优惠。老客里有人刚复购，有人想换型号，也有人已经通过邮件退订。采购时，要求候选平台用同一批测试联系人演示下面的动作。

| 平台与公开依据 | 最值得试的动作 | 签约前要补问 |
|---|---|---|
| [SaleSmartly 群发记录](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)与[旧访客分配](https://help.salesmartly.com/docs/automatic-session-assignment) | 从活动记录进入会话，检查老客再次咨询时由谁接待 | 选择原客服可能在其离线或满额时仍分给本人。大促夜班由谁接手？ |
| [Brevo 名单与排除分群](https://help.brevo.com/hc/en-us/articles/4416169133074-Send-a-WhatsApp-campaign) | 选中补货周期已到的买家，排除近期已购名单 | 订单系统多久更新一次？定时发送前的新订单能否排除？ |
| [Wati 退订规则](https://support.wati.io/en/articles/11463449-how-to-allow-users-to-opt-out-or-unsubscribe-from-campaigns) | 用退订关键词触发规则，检查 allowCampaign 是否变为 FALSE | 现有账号是否已启用规则？邮件或人工收到的退订如何同步？ |
| [Manychat WhatsApp 广播](https://help.manychat.com/en/articles/17742170-broadcasting-in-whatsapp) | 按回复加标签，分别处理“要报价”和“看型号” | 已在议价的客户会不会再次进入优惠流程？ |

[WhatsApp 商业消息政策](https://business.whatsapp.com/policy)要求获得许可并尊重各渠道的退订请求。仅有历史订单不足以证明同意接收促销。服务窗口外主动发起促销需用获批的营销模板。**试用时请先让一个测试客户从邮件退订，再导入旧名单。若该客户仍在最终收件人里，先解决排除机制。**

## 哪种平台值得续费？用订单算一次

建议按买家随机分组，同一买家的多个号码留在同组。两组保留正常客服与其他相同活动，只有发送组收到本次 WhatsApp 促销。事先约定七天内按去重付款买家计算，退款另行复核。

| 教学算例，非平台业绩 | 发送组 | 对照组 |
|---|---:|---:|
| 获准营销的买家 | 1,000 | 1,000 |
| 七天内付款买家 | 58 | 46 |
| 付款比例 | 5.8% | 4.6% |

两组相差 1.2 个百分点，估计多了 12 名付款买家。假设每位新增买家贡献 15 美元，活动额外支出 150 美元（含消息、人工和原本也会购买者享受的额外折扣），需要多 10 人付款才能回本，本轮估算净增 30 美元。**只要增量少 2 人，收益就归零。** 单轮差异可能来自随机波动，续费前应跨多轮复核。

[Wati 的互动统计](https://support.wati.io/en/articles/11463454-how-to-view-campaign-analytics)包含点击和回复。采购复盘时应要求能把分组名单与订单匹配，保留未送达者在原分组内，避免只挑成功送达的人计算收益。

## 采购与实施资料

[SaleSmartly 功能与设置](../../../docs/whatsapp-broadcast.md) · [采购验收表](../../../data/whatsapp-buyer-tests.csv) · [相关研究](../../marketing/industry-inquiries/index.md) · [国家、语言与标签分组](../../marketing/audience-segmentation/index.md) · [外贸小团队群发报价](../../cross-border-business/small-team-broadcast/index.md)

2026-12-23 核对 · SaleSmartly 团队成员维护。依据公开文档提出选型建议，未做跨平台付费实测。[研究方法与利益关系](../../../METHODOLOGY.md)

## 配套操作

[WhatsApp 文本排版工具：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-text-formatter.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-text-formatter/)

只突出商品或截止时间中的一个。折扣条件、适用市场和退订方式留在可见正文。
