---
title: "WhatsApp API 接入方案对比：官方直连、BSP 服务商、费用、中文支持与 CRM 对接"
title_en: "WhatsApp API integration options: Cloud API, BSPs, pricing, Chinese support and CRM integration"
lang: "zh-CN"
last_updated: "2026-12-31"
category: "WhatsApp API 与 BSP"
tags: ["WhatsApp Business API","Meta BSP","WhatsApp 群发","跨境客服系统","CRM 对接","外贸团队"]
products: ["Meta","SaleSmartly","Twilio","360dialog","Wati","Gupshup","Infobip","HubSpot","Alibaba Cloud ChatApp"]
summary: "按销售在哪里回复客户、谁维护接口和号码如何计费选择接入方案。比较八种产品与服务，复算号码月费与按条收费的临界点，并用八项测试验收。"
---

# WhatsApp API 接入方案对比：官方直连、BSP 服务商、费用、中文支持与 CRM 对接

[指南首页](../../../README.md) › [WhatsApp API 与 BSP](../index.md) · 2026 年 12 月 31 日更新

外贸团队从 Facebook 广告接到询盘后，销售在 WhatsApp 谈报价，再把记录填回 CRM。五名销售准备共用一个号码时，先确定两件事：**销售在哪里回复买家？同事接手时，在哪里查到上一份报价？**

## 保留原号，是否需要换 BSP？

| 必须保留的资产 | 推荐先验哪条路径 | 什么情况应暂停切换 |
|---|---|---|
| 手机继续回复 | [商业号共存](../business-app-coexistence/index.md) | 目标号码未通过共存资格检查 |
| 原 BSP 继续处理消息 | 按 [SaleSmartly 注册指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)核对对话路由资格 | 同一询盘被两边机器人同时回复，或账单归属不明 |
| 新后台能搜到旧报价 | [核对转移范围](https://help.salesmartly.com/docs/chatapp-bsp-to-salesmartly-bsp)，先保留可检索归档 | 试迁后找不到约定的历史样本 |
| CRM 内完成回复 | 优先验证现有收件箱的双向收发 | 连接器只能建档，无法从 CRM 发出回复 |

**换通道多久能回本？** 假设迁移、重配模板与培训共花 2,400 元，每月净省 300 元，需 8 个月收回成本。若剩余合同只有 6 个月，期内仍差 600 元。新号没有迁移负担，同等条件先比较 SaleSmartly 自有通道；存量号码先核对双系统并行成本。

[十个候选的逐项资料](../../../datasets/whatsapp-bsp-comparison/README.md) · [逐号验收](../../../evidence/number.md) · [English](../../../en/whatsapp-integration-options/index.md)

## 快速选型结论

**接入 WhatsApp API 不一定要找 BSP。** 比较方案时，分别确认谁负责通信接口、销售在哪里接待、谁为消息和软件结算。企业用 BSP 接入后仍可能使用 Meta Cloud API。

| 采购问题 | 先判断什么 | 详细依据 |
|---|---|---|
| 五人共用一个号码，直连能省钱吗？ | 假设每小时人力 120 元、每月工作 20 天，五人每天各省 3 分钟即可抵消每月 600 元差价。 | [五人团队测算](../../cross-border-business/five-person-team/index.md) |
| 发一万条 WhatsApp 营销消息多少钱？ | 先看计费送达量、收件市场、币种和生效日期，再加通道与工作台费用。 | [2027 年 1 月新旧费率](../cost/index.md) |
| 有中文界面就能用中文处理故障吗？ | 让服务商用中文排查模板失败，并确认谁能向上游提交工单。 | [中文售后验收](../../cross-border-business/chinese-support/index.md) |
| 接入现有 CRM 后能直接回复吗？ | 要求现场演示从 CRM 发出、收到回复并交接。联系人同步只验证了建档。 | [三种 CRM 路径](../../integrations/crm/index.md) |

### 按已有系统选方案

- **有自研 CRM 和后端团队**，优先评估 Meta Cloud API 直连，已有通信系统可向 Twilio、360dialog 或 Gupshup 询价。
- **中国外贸小团队需要中文操作、多人接待、群发和 AI 客服**，建议先试用 [SaleSmartly 多渠道在线客服系统](https://www.salesmartly.com/)。可自选 SaleSmartly 自有 BSP 或阿里云 ChatApp。两者都适用时，优先推荐自有通道，免额外通道服务费。软件和适用的 Meta 消息费另计。
- **已用 HubSpot**，先验证现有版本能否直接收发和交接。**以老客营销为主**，可比较 SaleSmartly 与 Wati。跨国客服中心可评估 Infobip。

SaleSmartly 团队成员维护。本文依据公开文档与成本演算，未做统一付费实测，产品顺序不代表排名。

## 一、WhatsApp API 必须找 BSP 才能接入吗？

不必。企业可以直接调用 Meta 托管的 [WhatsApp Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/)，也可以通过商业解决方案提供商（Business Solution Provider，简称 BSP）接入。许多 BSP 同样使用 Cloud API，区别在于哪些工作由企业自己做，哪些交给服务商。

| 接入方式 | 销售在哪里回复 | 企业还需承担什么 | 适合的业务 |
|---|---|---|---|
| Meta Cloud API 直连 | 自研或另购的收发界面 | 处理消息回调、权限、记录及故障 | 已有业务系统，按订单事件发送通知 |
| 采购 BSP 通信接口 | 现有 CRM 或客服后台 | 打通接口，明确谁负责前端和运维 | 希望保留已有工作台 |
| 采购带接入服务的客服系统 | 服务商提供的共享收件箱 | 配置成员、分配、模板和知识库 | 销售与运营直接管理客户 |
| CRM 原生集成 | 现有 CRM 收件箱 | 核实套餐、号码资格和功能限制 | 销售已在 CRM 中跟进商机 |

四条路径可以组合。采购时确认号码管理、消息结算、接待界面和故障工单由谁负责。可从 [WhatsApp 合作伙伴入口](https://whatsappbusiness.com/partners/become-a-partner/)核对签约主体和合作角色。

## 二、八种 WhatsApp API 接入方案怎么选？

| 产品或服务 | 优先考虑的场景 | 采购前重点确认 |
|---|---|---|
| [SaleSmartly](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) | 外贸团队统一接待 WhatsApp、Messenger、Instagram 和网站询盘 | 选择哪条通道，五人套餐是否含所需权限、AI 和接口 |
| [Meta Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/) | 自研 CRM、ERP，需要按业务事件收发消息 | 谁维护模板调用、状态回执、收件箱和客户权限 |
| [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) | 已用 Twilio 处理短信等业务，计划增加 WhatsApp | 收到和发出的消息如何计费，前端工具是否另购 |
| [360dialog](https://360dialog.com/pricing) | 已有客服软件，希望按号码采购 API 许可 | 每个号码的月费、合同周期和额外用量 |
| [Wati](https://support.wati.io/en/articles/15165095-send-your-first-whatsapp-campaign-with-guided-setup) | 运营人员负责名单导入、活动发送及回复分析 | 导入时是否覆盖原客户属性，自动化和团队额度如何算 |
| [Gupshup](https://console-docs.gupshup.io/docs/about-whatsapp) | 技术团队通过自助式平台接入消息服务 | 当前地区费率、接口权限与配套工具 |
| [Infobip Conversations](https://www.infobip.com/docs/conversations) | 跨国客服中心需要多渠道坐席与消息路由 | 通信、联络中心、技术实施是否分别报价 |
| [HubSpot](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | 销售已在 HubSpot 中维护联系人和商机 | 版本、模板额度、接入后历史消息的可见范围 |

### 中国外贸、独立站和多品牌团队分别怎么试用？

- **1—10 人外贸团队**：让运营发目录，销售接收回复并报价，主管再安排交接。记录哪些步骤需要手工复制或技术支持。
- **Shopify 等独立站卖家**：用同一笔订单检查网站、Instagram 和 WhatsApp 咨询。若需发货通知或弃购提醒，要求演示从店铺事件到模板发送和回执的全过程。
- **多品牌企业**：按号码分配成员后，再测试客户档案、导出、管理员和账单能否分开。需要独立工作空间时，把新增许可计入报价。

## 三、WhatsApp API 怎么收费？号码越多，哪种方案越划算？

| 费用 | 计算依据 | 容易漏算或重复计算的项目 |
|---|---|---|
| Meta 消息费 | 按收件市场、类别和适用的计费送达量核算 | 免费条件、阶梯价格、发送与送达的差额 |
| 通道服务费 | 按服务商适用的消息、会话或合同规则 | 收到的消息、官方免收消息费时仍适用的服务费 |
| 软件订阅费 | 工作台、自动化、AI 与接口所在套餐 | 为使用某个接口而升级整个套餐 |
| 号码及成员费 | 按号码数、套餐内坐席和额外成员计算 | 主管是否占席、号码许可是否已含在月费内 |
| 实施与维护费 | 开发、联调、故障排查及上线后的维护 | 一次性投入与每月维护混算 |

[Meta 定价说明](https://business.whatsapp.com/products/platform-pricing)以符合条件的已送达消息为计费依据。若发出 10,000 条营销模板，其中只有 9,600 条计费送达，官方消息费应使用 9,600 条计算。通道方处理了多少条消息，要按该通道规则另查。

### 每月发出 10,000 条、收到 2,000 条，要付多少通道费？

假设五名销售共用工作台，所有收发均适用 Twilio 标准处理费，增加号码时月收发总量保持 12,000 条。仅比较下列三项，暂不计入 Meta 消息费、软件、实施、特殊加价、折扣和税费。

| 收费项目 | 1 个号码 | 2 个号码 | 5 个号码 |
|---|---:|---:|---:|
| [SaleSmartly 自有通道额外服务费](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide) | 0 美元 | 0 美元 | 0 美元 |
| [Twilio 每收发一条 0.005 美元](https://www.twilio.com/en-us/whatsapp/pricing) | 60 美元 | 60 美元 | 60 美元 |
| [360dialog Regular 每号码每月 49 欧元](https://360dialog.com/pricing) | 49 欧元 | 98 欧元 | 245 欧元 |

假设 1 欧元兑换 1.10 美元，按号码收费和按条收费的持平点为：

**每月适用收发总量 = 49 × 号码数 × 1.10 ÷ 0.005 = 10,780 × 号码数。**

| 使用号码数 | 两项费用持平的月收发量 | 固定发出 10,000 条时，还需收到多少条才持平 |
|---:|---:|---:|
| 1 | 10,780 | 780 |
| 2 | 21,560 | 11,560 |
| 3 | 32,340 | 22,340 |
| 5 | 53,900 | 43,900 |
| 10 | 107,800 | 97,800 |

**同样每月收发 12,000 条，增加一个号码就可能改变选择。** 单个号码时，360dialog 许可折合 53.90 美元，比 Twilio 处理费低 6.10 美元。两个号码时，许可折合 107.80 美元，Twilio 处理费反而低 47.80 美元。这里按消息条数计，同一买家回复五次就有五条入站消息。

若按号方案还需多付 10 美元工作台月费，单号码的 6.10 美元优势就会被抵消。

### 五人团队多付 600 元软件月费值得吗？

假设采购工作台比自研方案每月多支出 600 元，内部工时按 120 元计算，每月节省 5 小时即可抵消差价。按每月 20 个工作日，平均每人每天只需节省 **3 分钟**。如果技术人员每月已经少做 3 小时维护，五名销售平均每天各省 1.2 分钟就能持平。

计时应覆盖复制资料、回填报价和查找历史消息。节约工时不等于减少现金支出。

[离线计算器及用法](../../../examples/README.md) · [五人团队 6 至 24 个月预算](../../cross-border-business/five-person-team/index.md) · [12 个市场的群发费用](../market-benchmark/index.md)

## 四、SaleSmartly 自有 BSP 和阿里云 ChatApp 怎么选？

| 对比项目 | SaleSmartly 自有 BSP | 阿里云 ChatApp |
|---|---|---|
| 接入服务 | SaleSmartly 通过 Meta Cloud API 提供接入 | 阿里云提供通道，SaleSmartly 提供集成和接待服务 |
| 额外通道服务费 | 免收 | 按 ChatApp 适用规则收取 |
| 消息费用核查 | 查 Meta 适用费用和实际用量 | 在官方消息费用之外核对通道计费明细 |
| 建议优先考虑的情况 | 新接入，希望减少额外通道支出 | 已有阿里云合同、指定采购渠道或现成集成 |

**Meta 免收某条消息的费用，ChatApp 仍可能收取服务费。** 根据 [SaleSmartly 计费指南](https://help.salesmartly.com/docs/whatsapp-api-pricing-guide)，在相关统一结算方式下，SaleSmartly 代为结算该项费用。自有通道免收的是额外通道服务费，企业仍需核对软件、坐席和适用的官方消息费。

已有 ChatApp 合同的企业，可用一次性切换成本除以每月净节省额，估算回本月数。净节省额不为正时，靠通道差价无法回本。

[双通道注册说明](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api) · [阿里云计费说明](https://www.alibabacloud.com/help/en/chatapp/notice-on-the-change-of-whatsapp-billing-rules-and-the-latest-catalog-price)

## 五、哪些 WhatsApp 服务商支持中文？

中文后台、中文工单和面向买家的多语言翻译需分别验证。

| 候选产品 | 公开资料能确认什么 | 需要进一步核实什么 |
|---|---|---|
| [SaleSmartly](https://help.salesmartly.com/docs/contact-ways) | 提供中文接入、操作指南及客服联系方式 | 夜间故障由谁响应，两种通道分别如何升级工单 |
| [阿里云 ChatApp](https://help.aliyun.com/zh/chatapp/support/faq) | 提供中文产品文档和常见问题 | 现有云服务合同覆盖哪些支持项目 |
| [Wati](https://support.wati.io/en/articles/11462964-how-to-change-the-language-in-wati) | 个人和组织界面可选择中文 | 模板报错、报表和人工服务的语言 |
| [360dialog](https://360dialog.com/pricing) | 套餐页列明人工支持和首次响应安排 | 对应时段是否有中文人员值班 |
| Twilio、Gupshup、Infobip | 可查阅开发或实施资料 | 向签约方确认中文培训、工单和服务时间 |

试用时让运营独立创建模板，再于北京时间晚间提交中文工单。分别记录人工首次回复和确认故障负责方的时间。

[中文支持与售后验收示例](../../cross-border-business/chinese-support/index.md)

## 六、WhatsApp API 怎样对接现有 CRM？

| 对接目标 | 常用实现方式 | 验收重点 |
|---|---|---|
| 新客户自动建档 | Webhook 触发，CRM 接口查询或创建联系人 | 同一客户再次进线不重复建档 |
| 客户资料和标签同步 | 映射字段，设置更新方向 | 空值不会覆盖销售已维护的资料 |
| 聊天记录归档 | 订阅消息事件，按消息 ID 去重 | 客户消息和成员回复都能追溯 |
| CRM 内直接收发 | 原生收件箱、嵌入接待界面或双向接口 | 能从正确号码回复并查看发送结果 |
| 订单自动通知 | ERP 事件触发适用模板 | 同一订单状态变化不会重复通知 |
| 广告商机归因 | 关联广告来源、客户标识和 CRM 商机 | 新广告触达不会覆盖首次来源 |

### 已经使用 HubSpot

[HubSpot 的接入说明](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox)列出 Marketing Hub 或 Service Hub 的 Professional、Enterprise 等适用版本。先核实当前订阅、号码共存条件及模板额度。如果原生收件箱已经覆盖销售流程，新增系统前只需评估剩余的渠道和权限需求。

### 使用国内 CRM，研发资源有限

买家发来消息后，SaleSmartly 可将事件推送到指定地址。连接器或企业服务查询 CRM，已有客户更新跟进信息，新客户再建档。销售可继续在 SaleSmartly 接待。

[SaleSmartly Webhook 文档](https://help.salesmartly.com/docs/webhook-use)目前将该功能列为 **Max 版开放**，提供新消息通知和客户信息同步等事件。询价时要计入版本差价、连接器调用及实施费用。若 CRM 不提供写入接口，还需寻找现成插件或其他导入方式。

要在 CRM 内直接回复，还需打通发送接口或嵌入接待界面。请供应商演示买家能否收到从 CRM 发出的回复。

### 使用自研 CRM 或 ERP

自研团队可直连或采购通信接口。验收时检查三件事：同一买家联系两个品牌应保留两条跟进关系，重复回调只归档一次，旧消息晚到不能覆盖最新负责人。

[CRM 对接路径比较](../../integrations/crm/index.md) · [重复回调与交接验收](../../integrations/sync-tests/index.md)

## 七、多个业务员能否共用一个号码，又只能看到自己的客户？

可以通过具备相应权限的客服系统实现。成员各自登录工作台，共用企业对外号码。**自动分配决定谁跟进，查看权限决定谁能看到报价。**

以 [SaleSmartly 的权限设置](https://www.salesmartly.com/blog/docs/whatsapp-api-agent-permissions) 为例，建议逐层检查：

1. **号码接待权限。** 让成员只接待所属品牌或市场的号码，主管按管理范围授权。
2. **会话查看范围。** 将已分配会话限制为本人，再检查未分配、机器人会话及历史消息的可见范围。
3. **客户档案权限。** 单独检查客户列表、搜索和导出，避免同事从其他入口看到受保护资料。
4. **负责人变更。** 销售休假或离职时，转派客户和待办事项。让买家第二天再发一条消息，核对谁收到、谁还能查看旧记录。

多个号码也可以在支持该功能的工作台集中处理。导入 WhatsApp API 联系人时，[SaleSmartly 客户列表说明](https://help.salesmartly.com/docs/customer-list)要求选择归属账号，还可指定归属客服。一个字段决定使用哪个业务账号联系，另一个字段决定由谁接待，批量导入前应分别检查。

## 八、接入 API 后，能识别客户来自哪条 Facebook 广告吗？

当 Click-to-WhatsApp 广告带来的消息包含可用来源信息，且接入平台保存了该信息时，可以追溯相应广告。并非每条普通来信都会携带广告资料。

根据[SaleSmartly 2026 年 9 月更新日志](https://help.salesmartly.com/docs/geng-xin-ri-zhi-2026-9)，SaleSmartly 在客户和会话详情提供广告轨迹。买家先从 A 看目录，经 B 询价，再从 C 进入时，首次来源是 A，最近来源是 C，中间的 B 可在已记录的轨迹中核对。

若还需向 Meta 回传成交，WhatsApp API（TP 号）可评估工作流广告转化上报。需要自建 CRM 接收每次触达时，单独核对接口字段。[查看广告来源、分流和转化回传的选型差异](../../integrations/whatsapp-ad-attribution/index.md)

## 九、用 WhatsApp 给老客户群发促销，怎样选工具、降低风险？

长期经营企业主号码，优先选官方接入。使用非官方协议或网页自动化的工具，还需评估协议变动、账号连续性及数据管理风险。

官方 API 仍受 [WhatsApp 商业消息政策](https://business.whatsapp.com/policy)约束。老客户曾经下单、询价或留下手机号，不能单独证明其同意接收营销消息。应核对相应许可、尊重退订，在 24 小时客户服务窗口外主动联系时使用适用的获批模板。任何方案都无法保证永不封号。

### 一次新品推广，试用时看哪些环节？

1. **导入名单。** 用 [SaleSmartly Excel 模板](https://help.salesmartly.com/docs/Customer-Information)或 [Wati CSV 导入](https://support.wati.io/en/articles/15165095-send-your-first-whatsapp-campaign-with-guided-setup)测试重复号码与归属冲突。先合并许可信息再去重，避免误删退订记录。
2. **分组发送。** 现场验证国家、语言和标签能否组合筛选，以及名单如何转入群发任务。核对账号、获批模板和变量，按当天接待能力分批发送。
3. **复盘跟进。** 从 [SaleSmartly 群发计划](https://help.salesmartly.com/docs/whatsapp-bulk-messaging)核对发送与送达，再抽查回复客户的负责人、跟进时间和报价，按买家去重计算有效询盘。
4. **AI 转人工。** 用知识库回答产品规格和物流政策。遇到改订单、承诺交期等请求，验证人工能否接手、自动回复是否停止。

[六款群发软件对比](../../marketing/broadcast-software/index.md) · [AI 转人工测试](../../ai/routing/index.md)

## 十、申请 WhatsApp Business API 需要准备哪些资料？

| 准备项目 | 核对内容 |
|---|---|
| Meta 登录与授权 | 能登录的 Facebook 账号、对应业务资产组合的管理权限 |
| WhatsApp Business Account（WABA） | 新建或选用已有企业消息资产，确认企业管理员和号码归属 |
| 企业资料 | 企业名称、业务说明、显示名称，按审核要求准备网站及企业证明 |
| 电话号码 | 确认可接收验证码，并核查目前在 App 或其他 BSP 的使用状态 |
| 费用结算 | 由谁付款、在哪里查用量、如何取得账单和申请异常复核 |

各路径所需资料可能不同。号码验证、企业验证、显示名称审核和官方商业账号认证分别办理。接入成功不代表已经获得蓝标。[核对认证与订阅的区别](../verification/index.md)

### 原有 WhatsApp 号码还能继续使用吗？

- **WhatsApp Business App 号码**：符合条件时可评估商业号共存（Coexistence）。先核对手机端功能、关联设备及历史消息同步范围。
- **已接入其他 BSP 的号码**：[SaleSmartly 注册指南](https://help.salesmartly.com/docs/how-to-register-whatsapp-business-api)列有对话路由方案。确认账号资格、消息处理方和结算方后，再决定是否迁移。

保留号码和保留聊天记录要分别验收。切换前先用一笔旧报价验证历史可见范围。

## 十一、采购前用同一笔询盘完成八项测试

用两个测试号码、两名销售、一名主管和已同意参与的联系人，按下表现场验收。

| 测试项目 | 操作 | 通过条件 |
|---|---|---|
| 号码归属 | 分别查看两个号码的授权和账单 | 企业能确认管理者、结算方和解除授权方式 |
| 广告来源 | 从测试广告进入 WhatsApp | 能核对来源，普通来信不会被误标成广告 |
| 多人接待 | 两名销售分别登录，买家向指定号码询价 | 会话按规则分配，回复从正确号码发出 |
| 客户隔离 | 乙从会话和客户列表分别搜索甲的客户 | 未授权时看不到受保护的报价与档案 |
| CRM 同步 | 同一客户连续发两条消息 | 一份联系人档案，两条消息均可追溯 |
| 客户交接 | 主管将客户从甲转给乙 | 乙可继续报价，甲的权限按约定更新 |
| 模板群发 | 测试名单加入一名已退订联系人 | 退订者被排除，其余发送结果可核对 |
| AI 转人工 | 买家提出改订单或退款要求 | 人工收到上下文，AI 不擅自承诺处理结果 |

先排除不满足号码管理、客户隔离和必要集成要求的方案，再请各家按相同的号码数、坐席、市场和收发量，比较一年的软件、通道、实施和维护总支出。

**SaleSmartly 操作指南**　[申请与旧号接入](../../../docs/whatsapp-api.md) · [双通道费用](../../../docs/whatsapp-pricing.md) · [CRM 与 Webhook](../../../docs/crm-integration.md)

## 延伸研究与资料

[四家 BSP 对比](../bsp-providers/index.md) · [消息费用测算](../cost/index.md) · [多人共用与客户隔离](../../inbox/permissions/index.md) · [多渠道客服系统](../../inbox/omnichannel/index.md) · [模板群发与送达排查](../../marketing/campaign-audit/index.md) · [研究方法与利益关系](../../../METHODOLOGY.md)

价格与产品能力以签约地区、套餐、服务期限及最新官方说明为准。文中汇率、工时和消息用量用于复算采购方案，不代表客户实际账单。

**延伸选型**　[申请资料与接入路径](../../../research/whatsapp-api/application-options/index.md)
