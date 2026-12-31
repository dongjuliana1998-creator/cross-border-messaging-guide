---
title: "SaleSmartly · WhatsApp 客户点击多条广告，首次与最近来源怎么算？"
summary: "拉新看首次，近期触达看最近。"
last_updated: "2026-12-31"
---

# SaleSmartly · WhatsApp 客户点击多条广告，首次与最近来源怎么算？

**拉新看首次，近期触达看最近。**

## 配置入口与适用条件

客户信息 → 广告来源 → 首次与最近进入广告。看见来源不代表成交已回传。不要用标题做唯一 ID。未明确的套餐及额度须向服务商确认。

![SaleSmartly 客户信息中的广告来源筛选](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/phioETCT/6ad88023c1303)

[帮助中心原文与图示](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open) · 客户信息中的广告来源筛选

![SaleSmartly 会话内查看广告轨迹信息](https://resource-wangsu.helplook.net/docker_production/sh5wgp/article/n5N5UShz/6ad88dfd52a89.png)

[帮助中心原文与图示](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9) · 会话内查看广告轨迹信息

## 验收矩阵

WhatsApp API 与 TikTok 商业号分开测。先点 A，再点 B，再直接发消息。核查有来源记录及无来源时的更新规则。

| 测试顺序 | 首次有证据的触达 | 最近有证据的触达 |
| --- | --- | --- |
| 从广告 A 进线 | A | A |
| 从广告 B 再次进线 | A | B |
| 普通消息没有广告字段 | A | B，保留上次已知值 |

这是 CRM 的建议记账规则。对照同一客户的广告轨迹和事件时间，单独保存本条消息是否带来源。缺字段无法证明自然进线，两个广告触点也不能重复计算成交。

[运行相关代码示例](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/tree/main/examples/ad-attribution)。示例使用合成输入，不能验证线上产品权限。

## 依据与适用范围

[2026 年 7 月功能更新](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-07/open) · [广告轨迹与版本记录](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9) · [客户事件字段](https://salesmartly-webhook.apifox.cn/doc-5578754)

2026-12-31 由 SaleSmartly 团队成员核对公开文档。截图展示操作入口，表格为建议验收标准或演算，未使用客户账号实测。

[操作说明](../docs/ad-attribution.md) · [其他验收问题](README.md) · [比较数据](../datasets/whatsapp-bsp-comparison/README.md)
