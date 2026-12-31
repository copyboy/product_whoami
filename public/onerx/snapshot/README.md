# OnerX · 跨境收付与资金管理

**架构设计稿 v0.69　｜　业务知识、软件构造、AI 研发与运营　｜　当前为文档设计**

<a id="business-architecture"></a>

## 总体业务架构

**OnerX 是一个为多方参与者提供价值转移与资金管理服务，通过商业约定组织交易、确认经济权益、管理资金资源并持续履行商业承诺的系统。**

```mermaid
flowchart TB
    O["商业目标<br/>客户价值 · 持续盈利 · 风险可控"]

    M["统一商业模型<br/>参与方基于约定进行价值交换<br/>形成并履行权利与义务"]

    O --> M

    subgraph CORE["核心业务体系"]
        direction TB

        subgraph BASE["商业安排"]
            A["① 参与方与商业关系"]
            B["② 产品与服务"]
        end

        C["③ 交易与经济结果<br/>权利与义务"]

        subgraph RESULT["经济记录与履约"]
            D["④ 账户与账务"]
            E["⑤ 资产与资金履约"]
        end

        A --> C
        B --> C
        C --> D
        C --> E
        E --> C
        D <-->|核对| E
    end

    M --> CORE

    G["治理与控制<br/>资格 · 授权 · 风险 · 合规 · 审计"]
    P["运营管理<br/>监测 · 异常 · 恢复 · 客户服务"]
    F["经营管理<br/>收入 · 成本 · 利润 · 资金效率"]

    G -.约束.-> CORE
    P <-->|持续运营| CORE
    CORE --> F
    F -->|经营反馈| O
```

从[商业目标](docs/business/objectives.md#goals)出发，用[统一商业模型](docs/architecture/business-model.md)解释为什么分五组，再看[组间交接](docs/architecture/model-map.md#groups)和[一笔钱的去向](docs/architecture/business-model.md#walk)。总图中的箭头表达业务关系。实际来款可以先于订单，治理和运营贯穿各组。

## 首条商户服务

[六类业务如何衔接](docs/business/services.md#product-map)　/　[产品与五组模型的独立核对](acceptance/services.md#product-map)

首先把收取 USDT、向商户兑现约定的美元权益、持有余额和银行出款连成一条可追踪的业务路径。按多个经营主体、产品和渠道能长期共存来设计，实际经营范围逐项开放。**让一个人能长期驾驭整个系统。** AI 承担主要研发工作，产品投入运营后也要在授权范围内持续承担日常运营工作。负责人把握商业方向、风险边界和重大例外。见[研发与运营分工](docs/business/objectives.md#operating-model)。

**怎样判断进展**　按[目标层级](docs/business/objectives.md#goals)判断客户价值、资金安全和持续经营能力。沿[首条服务](docs/architecture/model-map.md#first-service)看商户拿到什么、仍有多少责任未结。用[运营续办](acceptance/recovery.md#handoff)和[共用时间预算](acceptance/services.md#capacity-cases)检验负责人能否兼顾研发与运营。见[目标修订与复审记录](changes/0018-goals-implementation/README.md)。

**首期选哪种模式**　[三种安排的取舍](docs/business/commercial.md#launch) · [资金、收益和人力测算](docs/business/economics.md#comparison) · [换条件复算](acceptance/business.md#launch)

**跟一笔钱**　[换主体或合作方式会改变什么](docs/business/commercial.md#fit) → [谁负责、何时可用、差额谁补、何时交付](docs/business/treasury.md#terms) → [逐次核对金额](acceptance/usd-delivery.md#walk) → [换银行连接时旧占用怎么算](acceptance/recovery.md#pool) → [首条服务还缺什么](docs/business/treasury.md#assessment)

> **[五组理业务，六问验模型，九域定权责。](docs/concepts.md)**
>
> 五组看一笔生意，六问查模型缺口，九域找事实的写入方。第 02 章合写前两组，第 03～05 章展开后三组，第 06 章再讲分工。

**独立审计**　实质交付按[审计规范](docs/engineering/audit.md)留证。[第二组首次补审](changes/0007-audit/audit/resolution.md)后已补[对照验收](acceptance/services.md#pairs)。[第二组修正](changes/0008-service-checks/README.md)已通过定向复审。[统一账务内核补审](changes/0009-ledger-review/audit/resolution.md)的四项重要问题已[修正并复审](changes/0010-ledger-checks/audit/resolution.md)。[第一组补审](changes/0011-relationships-review/README.md)与[总体架构复核](changes/0012-architecture-review/README.md)提出的七项修订已[通过定向复审](changes/0013-review-followup/audit/resolution.md)。[收单至应付](changes/0002-receipt/README.md)的首审阻断已修订，见[定向复核](changes/0002-receipt/audit/resolution-02.md)。[费用、分账与分润](changes/0014-fees-allocation/audit/resolution-03.md)已复审及补核。

**第三组从哪里读**　[从一项商业承诺推到交易结果](docs/business/transactions.md#results) → [模型工作台](http://127.0.0.1:4381/#group=TXN) → [同一笔款的七组对照](acceptance/receipts.md#result-pairs)。

**商户出款为何未结**　[履行与失败处置](docs/business/transactions.md#fulfillment) → [出款意图](http://127.0.0.1:4381/#id=TXN16) → [履约结论](http://127.0.0.1:4381/#id=TXN18) → [同额直付与提现的独立对照](acceptance/usd-delivery.md#paired-payout)。

**第五组 · 资产与资金履约**　[账上有 600.80，实际能付多少？](docs/business/treasury.md#asset-proof) 从[同一池的七个时点](acceptance/usd-delivery.md#asset-checks)查控制、许可、扣款和交付。

**第四组 · 账户与账务**　[原应付结清后，账上为什么还有 600？](domains/finance/README.md#responsibility) 从[同一笔钱的六个时点](acceptance/ledger.md#responsibility-checks)检查业务、凭证、余额与外部证据。

**第三组 · 交易结束与经济责任闭合**　先看[生命周期与闭合判断](docs/business/transactions.md#closure)，再按[同笔交易的不同截点](acceptance/receipts.md#closure-cases)区分产品结果、单项责任和整个约定范围。

**第三组 · 逆向交易与责任重建**　沿[原交付](docs/business/transactions.md#fulfillment)查[五种变化如何相连](docs/business/transactions.md#reverse)，再用[同一笔分账的分支](acceptance/allocation.md#reverse-cases)核对客户还应收多少、各方还应承担多少。

**五组复核**　[从原约和外部原件双向核对](docs/architecture/business-model.md#cross-check) · [哪些结论能对外确认](acceptance/responsibility.md#cross-check)

**经营主体**　[换签与存量责任](docs/business/commercial.md#legacy) · [逐簿核对及反例](acceptance/responsibility.md#walk)

**多单贯通**　[反转后的恢复与结案](docs/operations/reconciliation.md#restoration) · [共享余额与合并提现](docs/architecture/business-model.md#mixed) · [从历史反转查到责任](acceptance/mixed.md#late)

**五组贯通**　[一笔跨境收款如何形成两次提现](docs/architecture/business-model.md#trace) · [从银行回查错付、退款与追偿](acceptance/trace.md#reverse)

**场景与产品**　[从客户目标查到每一步](docs/business/services.md#product-scenarios) · [关联验收](acceptance/services.md#product-scenarios)

**模型设计入口**　从[五组的由来](docs/architecture/business-model.md#groups)进入[全局模型架构](docs/architecture/model-map.md)，再查[当前模型库](model-studio/models/architecture.json)和[建模维护约定](AGENTS.md)。按[首条资金路径](CURRENT.md#plan)优先核实平台如何取得、分配和交付美元。五组检查完整性，九域承担事实写权。工作稿 v0.69 已完成盘点、[第一组十二项六问](docs/business/relationships.md)、[资产最小引用](domains/rail/assets.md)和[第二组十五项六问](docs/business/services.md)。分别按[关系反例](acceptance/relationships.md)及[服务反例](acceptance/services.md)核对。第三组[收单至应付](docs/business/transactions.md#receipt)已有收款侧六问和[逐项验收](acceptance/receipts.md)。[费用、平台分账与伙伴分润](docs/business/commercial.md#allocation)关联 [FA01～24](acceptance/allocation.md)。设计基线 1.0 尚待其余各组补齐与复核。换会话可用[接手提示](CURRENT.md#restart)。

**第一次接手或只收到“继续”**　先读 [CURRENT.md](CURRENT.md)。从唯一的工作指针进入对应变更。已经拿到明确业务问题时，直接查[能力索引](docs/capabilities.md)。设计与实现、环境验证、生产开放分别判断。

| 需要回答什么 | 直接入口 |
|---|---|
| 哪些模型已有，哪些还需定义，跨组在哪里交接 | [各模型的依据与六问缺口](model-studio/models/concepts/) → [关键关系与数量约束](docs/architecture/model-map.md#connections) → [定版判据](docs/architecture/model-map.md#baseline) |
| 平台长期要支持什么，哪些已给出业务分支，哪些暂缓 | [完整业务能力地图](docs/capabilities.md) → [按客户问题查找](docs/capabilities.md#journeys) |
| 谁对一笔款负责、谁能使用哪个工具 | [责任安排](docs/business/commercial.md#arrangements) · [收付款工具](docs/business/instruments.md) · [平台分账](docs/business/commercial.md#allocation) |
| 一项业务承担多少风险、贡献多少、需要多少人力 | [风险与经营贡献](docs/business/economics.md) → [跨产品验收](acceptance/business.md) |
| 当前要交付什么，何时完成，完成后接哪一项 | [当前工作](CURRENT.md) → [变更索引](changes/README.md) |
| 域内对象和跨域协作怎样定义，哪些值得做成 DSL | [统一领域建模](docs/architecture/modeling.md) → [账务动作与过账声明](domains/finance/contracts.md) → [Nop 构造选择](docs/engineering/construction.md#model-choice) |
| 当前定义、变更经过和运行证据怎样区分 | [权威来源](docs/engineering/organization.md#authority) → [知识演进](docs/engineering/evolution.md) → [账务检验](records/reviews/modeling-ledger.md) |
| 什么已确认，什么是工作假设，什么要等业务决定 | [决定状态与边界](docs/decisions.md#baseline) |
| 一条规则在哪里维护，谁能改变它 | [文档组织规范](docs/engineering/organization.md) → [九个领域的职责与入口](docs/architecture/domains.md#owners) |
| 怎样从一句需求找到源定义、责任域与验收 | [第 10 章　软件建设体系](docs/engineering/system.md) → [能力索引](docs/capabilities.md#map) |
| Nop 的模型、手写行为、运行配置和生成物各自管什么 | [软件构造约定](docs/engineering/construction.md#source) → [生效和影响核查](docs/engineering/construction.md#effective) |
| 如何判断一个会话做出的结论可信 | [付款未知的完整关联](docs/capabilities.md#recovery) → [证据和补充验收](acceptance/scenarios.md#variants) |

## 按维护职责进入

| 位置 | 维护什么 | 常用入口 |
|---|---|---|
| `model-studio/models/` | 当前模型、分组、关系、六问与依据 | [维护约定](AGENTS.md) · [架构入口](model-studio/models/architecture.json) · [工作台](model-studio/README.md) |
| `docs/models.md` | 迁移时的目录快照，供追溯 | [一 · 关系](docs/models.md#rel) · [二 · 服务](docs/models.md#svc) · [三 · 交易](docs/models.md#txn) · [四 · 账务](docs/models.md#acc) · [五 · 资产](docs/models.md#ast) |
| `docs/concepts.md` | 统一说法，查清概念之间的关系 | [模型、领域与构造](docs/concepts.md#terms) · [AI 接手](docs/concepts.md#handoff) |
| `docs/business/` | 跨域商业约定、交易语义、资金关系 | [产品关系](docs/business/commercial.md) · [工具](docs/business/instruments.md) · [经营](docs/business/economics.md) · [交易](docs/business/transactions.md) · [资金](docs/business/funds.md) |
| `changes/` | 变更状态、前后差异及当时证据 | [变更记录](changes/README.md) · [版本与旧单](docs/engineering/evolution.md#compatibility) |
| `domains/` | 各域负责的对象、约束、可改变的事实 | [签约](domains/party/README.md) · [产品](domains/product/README.md) · [授权](domains/control/README.md) · [收款](domains/inbound/README.md) · [定价与换汇](domains/pricing-fx/README.md) · [结算与出款](domains/outbound/README.md) · [账务](domains/finance/README.md) · [渠道](domains/rail/README.md) · [对账](domains/recon/README.md) |
| `docs/architecture/` | 领域协作、运行边界、技术取舍 | [领域职责](docs/architecture/domains.md#owners) · [技术架构](docs/architecture/technology.md) · [Nop](docs/architecture/nop.md) |
| `docs/engineering/` | 如何设计、构造、验证与交接 | [建设体系](docs/engineering/system.md) · [组织规范](docs/engineering/organization.md) · [构造约定](docs/engineering/construction.md) · [交付](docs/engineering/delivery.md) |
| `docs/operations/` | 发生异常时的查证、升级和恢复条件 | [付款未知与恢复](docs/operations/recovery.md) · [对账与差错](docs/operations/reconciliation.md) |
| `acceptance/` | 从业务依据独立推导的预期、反例和观察点 | [范围](acceptance/README.md) · [跨产品预期](acceptance/business.md) · [不变量](acceptance/invariants.md) · [业务场景](acceptance/scenarios.md) · [恢复判据](acceptance/recovery.md) |
| `records/` | 当时的研究、原稿和评审 | [历史索引](records/README.md) · [九章审查](records/review.md) |

[决策记录](docs/decisions.md)说明哪些取舍有效、哪些仍待确认。[能力索引](docs/capabilities.md#map)把这些依据与领域、构造位置和验收相连。[CURRENT.md](CURRENT.md)指向接手任务，状态在各自变更条目维护。

## 业务全貌

下面沿一笔有订单的收款展开[总图](#business-architecture)中的核心业务，展示核对和差异处理。其他入口见[交易与经济结果](docs/business/transactions.md)。

```mermaid
flowchart TB
    A["谁在提供服务 · 谁在使用"] --> B["合同与产品开通"]
    B --> C["交易意图、报价及交易事实"]
    C --> D["经济分配与资金义务"]
    D --> E["履约 · 转入余额或直接交付"]
    E --> F["账户、预留与分录"]
    C --> G["渠道指令、外部事实和实际资产"]
    G --> E
    F --> H["业务、账务和外部证据核对"]
    G --> H
    H --> I["差异处理与恢复"]
    J["主体、授权、风险与限额"] -.约束.-> B
    J -.约束.-> E
    J -.约束.-> G
```

## 按问题深入阅读

前两版的取舍见[历史对照审查](records/comparison.md)。需要回查原推导时再进入[历次设计与研究资料](records/README.md)。历史参数和实验记录只在原范围内成立。

| 我现在要判断什么 | 建议先读 | 回查依据 |
|---|---|---|
| B 路线由哪些机制组成，哪些必须自建 | [07 技术架构](docs/architecture/technology.md)第 7.5～7.7 节 → [Nop 边界](docs/architecture/nop.md)第六至八节 | [B 路线原稿](records/N06.md) · [五条源码链](records/S07.md) |
| 新 AI 会话如何安全地完成一项改动 | [08 自主研发](docs/engineering/development.md)第 8.6～8.10 节 → [知识关联](docs/engineering/knowledge.md)第六至九节 | [原研发体系](records/P14.md) · [nop-code 研究](records/S08.md) |
| 如何判断已经正确、已经恢复 | [09 验证与交付](docs/engineering/delivery.md) → [独立验收](acceptance/README.md) | [原第 09 章](records/P15.md) · [历史验证限制](records/S10.md) |
| 为什么标价、实付、应付、实收和可提不同 | [资金专题](docs/business/funds.md)第六至八节 → [商户账户关系](docs/business/commercial.md) | [六轮选择](records/P04.md) · [多账户推导](records/N10.md) |

**材料效力**　[决策记录](docs/decisions.md)区分已确认的产品方向、设计提案和待决责任。前九章与专题解释目标架构，第 10 章说明如何继续建设。历史稿保留当时的备选和证据范围。全部材料均为 Markdown，没有在本次整理中新增、构建或运行工程及样例。

## 九章总体设计与软件建设体系

| 章 | 正文 | 适合回答的问题 |
|---|---|---|
| 01 | [项目目标与商业边界](docs/business/objectives.md) | 为什么做，服务谁，第一阶段交付什么，怎样衡量单人可持续性 |
| 02 | [商业关系与产品模型](docs/business/commercial.md) | 谁签约、谁担责、哪个经营单元能使用哪项服务 |
| 03 | [交易与经济结果](docs/business/transactions.md) | 交易、尝试、外部来款、分配、义务、退款和履约如何关联 |
| 04 | [账户与统一账务内核](domains/finance/README.md) | 从[过账矩阵](domains/finance/README.md#matrix)查何时记账、怎样保护、核销与重建 |
| 05 | [资产、资金管理与渠道](docs/business/treasury.md) | 报价、成交、头寸和外部执行如何核对 |
| 06 | [总体领域架构](docs/architecture/domains.md) | 每类事实由谁维护，跨域业务怎样协作，哪些边界值得保留 |
| 07 | [技术架构](docs/architecture/technology.md) | 怎样按 Nop 路线组织应用、事务、访问控制、调度与恢复 |
| 08 | [工程规范与 AI 自主研发](docs/engineering/development.md) | AI 自主到哪里，如何阻止规则、范围和架构逐渐漂移 |
| 09 | [验证与交付](docs/engineering/delivery.md) | 哪些证据足以说明变更正确，如何发现异常和安全恢复 |
| 10 | [软件建设体系](docs/engineering/system.md) | 业务知识、Nop 构造和 AI 如何协作，如何换会话继续推进 |

## 后续讨论形成的专题

| 设计材料 | 与正文的关系 |
|---|---|
| [已确认方向、默认规则与未决事项](docs/decisions.md) | 将历次选项还原为业务含义。区分能力、默认、例外和授权 |
| [资金义务、换汇分配与结算](docs/business/funds.md) | 深化第 03 至 05 章。明确共享账户、外部占用和三类结算 |
| [账务的 Nop 构造与 AI 研发](domains/finance/construction.md) | 从第 04 章追到模型、行为、装配和改动范围，对照[账务独立预期](acceptance/ledger.md#walk) |
| [技术路线与 Nop 原生能力边界](docs/architecture/nop.md) | 保留 A、B、C 比较，两次选型判断的前提，Nop 模块分工和取舍 |
| [领域表达、知识来源与 nop-code](docs/engineering/knowledge.md) | 连接业务知识、模型、代码与验收，说明如何定位影响并解释历史 |
| [总体审查与后续设计](records/review.md) | 记录九章审查后的修订、单人运营风险、取舍及待完善的设计 |

## 阅读与维护

- **商业与产品**　先看 01、02 和决策记录。要判断某笔业务能否开通，先明确主体、责任和授权。
- **交易与资金**　按 03 → 04 → 05 → 资金专题阅读。需要追查谁有权改变状态时，到 06 查唯一写入方。
- **技术与研发**　按 10 → 能力索引 → 构造约定定位问题，再按需查 06 至 09 和对应专题。采用 Nop B 路线继续设计，生产选型条件仍待确认。
- **跨会话接手**　[当前工作](CURRENT.md)保留唯一主线与后继。若发现旧指针，按第 10 章依据实际材料核对。

章节编号用于连续阅读。域内定义直接维护在相应领域，跨域约定由业务章节维护，独立验收按编号引用。软件构造研究另有一套编号，当前正文按主题整合，原稿使用 P、N、S 分类保留。P15 是总体设计的第 09 章，N09 是软件构造研究的第 09 章。原讨论中的计算参数、拼装方式和临时操作不作为产品规则。遇到新的明确决定，先更新决策记录，再改对应的定义及受影响的验收。
