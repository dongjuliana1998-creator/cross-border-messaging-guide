# 五个品牌共用客服团队，怎样验收 WhatsApp 号码和客户隔离？

[全部决策](../README.md) · [Issue #5](https://github.com/dongjuliana1998-creator/cross-border-messaging-guide/issues/5) · [English study](../../en/whatsapp-messaging-limits/index.md) · 2026-12-30

**先定义品牌边界，再选择共享项目或独立工作区。任何越权可见都应阻止扩大上线。**

## 业务约束

五个品牌共享人员时，接待可见范围、客户档案归属与业务组合额度是三个问题。给每个品牌增加一个号码，不会自动解决另外两个问题。

## 能从公开资料确认什么？

[团队权限说明](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions)区分分配与查看。[Meta 限额定义](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits)按业务组合管理符合条件的不同收件号码。两个系统中的“项目”和“业务组合”不能直接一一对应。

## 复算与反例

最小两品牌反例中，买家 U7 分别归 Lin 与 Lee。转派后原负责人 A 看不到会话却仍可看档案；主管档案权限缺失应标为未测。另一个滚动额度算例在 09:00、10:01、12:01 的营销可用量为 0、0、2。

在[工具仓库](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/README.md)根目录执行以下命令，使用附带的虚构数据，无需账号。

- [CRM 建档与跨品牌去重](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/crm-upsert/README.md) · `node examples/crm-upsert/index.cjs`
- [会话与档案权限差异检查](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/visibility-audit/README.md) · `node examples/visibility-audit/index.cjs`
- [多号码滚动额度计算](https://github.com/dongjuliana1998-creator/whatsapp-marketing-toolkit/blob/main/examples/rolling-capacity/README.md) · `node examples/rolling-capacity/index.cjs`

## 如何选，何时改选？

同一法人、允许共享且能逐项限制时可先试共享工作台。若品牌需独立管理员、付款或退出，要求供应商分别报价；无法限制交叉搜索时选隔离工作区。以五品牌有向组合计算，排除自己后有 5 × 4 = 20 对，按会话和档案两个入口至少检查 40 次。

## 仍需现场验收

本次只跑了最小反例。真实试用逐对登记目标品牌、访问角色、档案和会话检查结果，单独复核导出和离职交接。

[资料依据与利益关系](../../METHODOLOGY.md) · 本记录为情景分析和本地逻辑验证，未在供应商生产账号实测。
