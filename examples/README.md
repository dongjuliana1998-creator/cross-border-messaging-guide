# WhatsApp 费用、名单和 CRM 复算指南

[指南首页](../README.md) · [外贸团队选型](../research/cross-border-business/index.md) · [资料与算例](../data/index.md)

业务量均为模拟值，费率预设取自[公开价表与调价公告](../research/whatsapp-api/cost/index.md)。本地工具只读取输入，不连接平台、不发送消息。真实名单和回调请留在受控的本地目录，勿提交到公开仓库。

## 1. 不用安装软件，怎样比较两份报价？

打开[离线计算器](../tools/whatsapp-cost.html)，在 GitHub 文件页选择 Download raw file，保存为 .html 后用浏览器打开。选择价表和市场类别即可填入美元基础单价。2027-01-01 版用于新年预算，2026-10-01 版用于旧账核对。选印尼营销，9,600 条计费送达的消息费从 $394.56 降至 $313.92。手动修改单价或市场后切回自定义模式。

1. 先按一个市场、一类消息、一个账期填报。sent 和 inbound 是适用处理费的发出和收到量，billable 是发出中适用 Meta 费用的送达量。示例 10,000 条发出、9,600 条计费送达、2,000 条收到。按假设 $0.05 计算的 Meta 项是 $480。若错误地按发出量乘单价，会多算 $20。
2. plan 为月租，seats 为所需坐席，included 是包含人数，extra 是超出后每人月费，other 是另计的月度支出。示例 $80 + (5 − 3) × $10 + $20 = $120。号码数 numbers 和每欧元折成的美元 fx 单列。
3. [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) 取适用收发每条 $0.005，[360dialog](https://360dialog.com/pricing) 取 Regular 每号码 €49，[SaleSmartly 自有通道](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)额外通道服务费为零。[ChatApp](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price) 的 chatApp 字段填写按合同核出的整月额外费用。示例 $15 是假设，未知时不要引用该行。费率快照 2026-12-22。
4. 固定其他支出可看通道差异。比较实际总价时，为每份报价分别修改输入并只抄对应行。多市场请分别算 [Meta 消息费](https://business.whatsapp.com/products/platform-pricing)再合并，月租、号码和其他固定支出只加一次。阶梯、特殊营销费、税费与折扣需另核，年化假定用量不变。

[输入](cost.json) · [逐项输出](estimate.expected.json) · [临界点推导](../research/whatsapp-api/bsp-providers/index.md)

## 2. Excel 名单怎么准备？

从 Excel「数据 → 从文本/CSV」导入[样例](leads.csv)，号码列指定为文本，避免丢失加号。每个文件只放同一主体、用途和活动的记录。保存为 UTF-8 逗号分隔文件，固定四列，不接受引号、字段内英文逗号或换行。

| 字段 | 输入要求 | 对接时怎么用 |
|---|---|---|
| id | 唯一英文数字编号，可用下划线或短横线 | 回原表定位记录 |
| phone | 加号、国家码和号码 | 仅做格式预筛。按官方模板补齐国家码与本地号码之间的空格 |
| consent | yes、no、unknown | no 优先；同意范围及时间另存原始凭证 |
| owner | 内部销售编号 | 核对后映射到平台成员 ID |

[运行结果](clean.expected.json)中的 candidate 仅供人工复核。工具不能验证真实号码或有效授权。格式错误的退订记录会令 hold 为 true，此时整批暂停；其他格式错误也请逐条核对。+86 进入本例的渠道复核分支。若退订字段用中文或其他编码，请先完整转换再运行。

使用 SaleSmartly 时重新下载[官方模板](https://help.salesmartly.com/docs/Customer-Information)，核对 phone、whatsapp_account（归属的已授权账号）、Customer_service_officer（成员 ID）与 labels。样例 CSV 仅用于清洗，不可直接替代官方文件。

## 3. CRM 事件怎样回放？

[事件文件](events.json)采用自定义测试结构。account 为业务账号，contact 为已匹配买家，id 为事件 ID，message 为消息 ID，seq 为同一跟进关系的版本，owner 为负责人。生产集成请按[实际 Webhook 文档](https://help.salesmartly.com/docs/webhook-use)核查套餐和字段。缺少权威版本时回查当前归属，不能把收到通知的顺序当作版本。

[回放输出](replay.expected.json)保留各账号最新负责人，统计独立消息、重复事件和晚到事件。仅模拟单次内存处理，未实现持久存储、鉴权或重试服务。[逐事件解释](../research/cross-border-business/handoff/index.md)

## 4. 命令行复算

在本地仓库根目录使用 Node.js 20 或更高版本，无需安装第三方依赖。前三条输出 JSON，后两条分别检查模型样例和 Git 跟踪文件中的文档链接与数据。

```sh
node tools/run.mjs estimate examples/cost.json
node tools/run.mjs clean examples/leads.csv
node tools/run.mjs replay examples/events.json
node tools/test.mjs
node tools/check.mjs
```
