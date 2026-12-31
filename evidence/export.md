---
title: "SaleSmartly · SaleSmartly 如何导出超过 10,000 名 WhatsApp 客户？"
summary: "先看套餐，再区分已选客户、最近记录和全量导出。"
last_updated: "2026-12-31"
---

# SaleSmartly · SaleSmartly 如何导出超过 10,000 名 WhatsApp 客户？

**先看套餐，再区分已选客户、最近记录和全量导出。**

## 配置入口与适用条件

客户列表 → 客户 → 勾选 → 导出。单独验聊天记录导出，客户 Excel 导出不能证明完整对话也可导出。未明确的套餐及额度须向服务商确认。

![SaleSmartly 导入客户时下载官方 Excel 模板](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/WdjVZcQs/6b1bba64eb646.jpg)

[帮助中心原文与图示](https://help.salesmartly.com/docs/Customer-Information) · 导入客户时下载官方 Excel 模板

![SaleSmartly 客户列表的导出入口与范围选择](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/WdjVZcQs/6b1bbca152b7f.jpg)

[帮助中心原文与图示](https://help.salesmartly.com/docs/Customer-Information) · 客户列表的导出入口与范围选择

## 验收矩阵

Pro 价目表列单次前一万条，Max 和 Custom 列全量。对照导出前后唯一客户数；若重复取最近一万条，第二次无法补齐旧记录。

| 对象 | 资料能确认什么 | 还需验什么 |
| --- | --- | --- |
| Pro | 价格页列单次最多前 10,000 条 | 能否按互斥条件分批 |
| Max 或 Custom | 价格页列全量导出 | 当前角色、筛选和导出字段 |
| 聊天记录 | 价目表另列 | 文件是否包含业务需要的消息 |

假设两次各取一万条，重叠六千条，合并后只有一万四千个唯一客户。按同一快照中的客户 ID 求并集，若目标为一万五千名，还差一千名。手机号相同的不同品牌客户需先约定去重范围。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/contact-import)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[客户导入导出](https://help.salesmartly.com/docs/Customer-Information) · [套餐与额度](https://www.salesmartly.com/pricing)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/customer-segmentation.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
