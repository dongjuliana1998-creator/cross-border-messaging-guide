---
title: "展会名单导入 WhatsApp 后，怎样避免重复营销和客户错分？"
title_en: "Trade show lead reconciliation"
lang: "zh-CN"
last_updated: "2026-12-30"
category: "中国外贸团队选型"
tags: ["中国外贸团队选型","WhatsApp API","跨境客服系统"]
products: ["SaleSmartly","Meta"]
summary: "用同一批样例区分营销许可、消息归档与销售归属。"
---

# 展会名单导入 WhatsApp 后，怎样避免重复营销和客户错分？

[指南首页](../../../README.md) › [中国外贸团队选型](../index.md)


**同一号码是否可以发、是否应保留历史消息、由谁继续报价，需要分别判断。** 展会名片只能证明有联系方式。先按[商业消息政策](https://business.whatsapp.com/policy)核实适用同意及退订，再导入工作台。

## 先保留首行会多选多少人？

[十行虚构名单](../../../examples/leads.csv)限定同一发送主体、用途与批次。两行格式异常，其余八行归一后有五个号码。如果按号码保留第一行再筛已同意且有负责人，会选出 L01、L03、L05、L10 四人。先合并决定再筛，只有两人进入复核候选。

| 行号 | 合并结果 | 下一步 |
|---|---|---|
| L01、L02 | 后一行退订且负责人空白 | 排除，不能先删空白行 |
| L03、L04 | 同号两个销售 | 主管确认归属前暂停 |
| L05、L06 | 同号、同人、同意一致 | 保留一个候选 |
| L07 | 用途许可未知 | 查原始同意记录 |
| L08、L09 | 科学计数法或国际前缀缺失 | 回查原表，不猜国家 |
| L10 | 独立记录 | 进入复核候选 |

本例多选的两人中，仅一人明确退订，另一人是分配冲突。把两人都记成退订会误判名单质量。该比例不能外推到真实展会。[清洗输出](../../../examples/clean.expected.json)只列行号，复核后才可映射到[厂商 Excel 模板](https://help.salesmartly.com/docs/Customer-Information)。

## 同一位买家联系两个业务号，CRM 要建几条记录？

[五次模拟回调](../../../examples/events.json)里，买家 buyer07 先在账号 a 出现版本 2，随后收到重试和版本 1；账号 b 复用了事件号 e2；最后 a 用新事件号再次通知同一消息。按全局事件号去重会丢掉 b，按事件号统计消息又会把 m2 算两次。

| 统计对象 | 本例结果 | 使用的键 |
|---|---:|---|
| 买家主档 | 1 | 已核实的 buyer07，本例预先给定 |
| 跟进关系 | 2 | 业务账号与买家，a 归 B，b 归 C |
| 独立消息 | 3 | 账号、买家、消息 ID |
| 独立事件 | 4 | 账号与事件 ID |
| 实际收到 | 5 | 包括重试 |

旧版本带来的 m1 仍要归档，但不能把 a 的负责人从 B 改回 A。销售归属分开保存也不代表可以向买家重复营销。跨账号发送前还要在相应品牌与用途范围核对退订。[复跑方法](../../../examples/README.md) · [回放结果](../../../examples/replay.expected.json) · [CRM 验收](../../integrations/sync-tests/index.md)

2026-12-22 · SaleSmartly 团队成员维护 · [研究方法](../../../METHODOLOGY.md)

## 配套操作

[WhatsApp 二维码生成器：输入与预期结果](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/docs/whatsapp-qr-code-generator.md) · [在线使用](https://dongjuliana1998-creator.github.io/whatsapp-marketing-toolkit/zh-cn/tools/whatsapp-qr-code-generator/)

长期印刷物优先用团队持有的号码。不同展位分开记录入口代号、版本和负责人。
