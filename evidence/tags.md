---
title: "SaleSmartly · WhatsApp 名单按国家、语言和标签分组后如何核对人数？"
summary: "预建访客标签，再映射名单，单独排除退订。"
last_updated: "2026-12-31"
---

# SaleSmartly · WhatsApp 名单按国家、语言和标签分组后如何核对人数？

**预建访客标签，再映射名单，单独排除退订。**

## 配置入口与适用条件

连接 → 归属账号；客户 → 标签管理 → 导入模板。表格标签要按模板分隔，标签本身不代表同意营销。未明确的套餐及额度须向服务商确认。

![SaleSmartly 创建访客标签并选择标签分类](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/ytTcAv/6a437f4ec8b91.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/tags-management) · 创建访客标签并选择标签分类

## 验收矩阵

用三条测试记录分别标巴西、葡语、两者都有。交集预期一条，并集三条。检查导入标签和发送前预览两处。

| 测试客户 | 已记录标签 | 同时命中且许可有效时 |
| --- | --- | --- |
| A | 巴西 | 排除，缺语言 |
| B | 葡语 | 排除，缺市场 |
| C | 巴西和葡语 | 保留 |
| D | 巴西和葡语，已退订 | 排除，退订优先 |

这是合成名单的目标结果。先把国家和语言映射为预建标签，再核对账号是否提供所需组合条件。如果后台无法表达交集，先在线下筛选合规名单并用单独批次标签复核。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/consent-filter)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[客户导入导出](https://help.salesmartly.com/docs/Customer-Information) · [标签管理](https://help.salesmartly.com/docs/tags-management) · [WhatsApp 群发教程](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/customer-segmentation.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
