# 当前工作　从这里接手 OnerX

[总览](README.md)　/　[决定效力](docs/decisions.md#baseline)　/　[怎样持续推进](docs/engineering/system.md)　/　[按业务查资料](docs/capabilities.md)

**先看总体**　[业务定义与总图](README.md#business-architecture) → [统一商业模型](docs/architecture/business-model.md) → [五组的关系](docs/architecture/model-map.md#groups) → [当前模型库](model-studio/models/architecture.json)。先说明商户要得到什么，再推导各组必须回答的问题。

**接手顺序**　先核 [CH-0069](changes/0069-product-scenarios/README.md) 和[产品与场景](docs/business/services.md#product-scenarios)，回看 [CH-0068](changes/0068-product-map/README.md) 和[产品总体架构](docs/business/services.md#product-map)。沿[组合反例](acceptance/services.md#product-map)继续推导统一产品描述，优先以收单核直付、支付链接、订阅与 Token 的组合，分清入口、协议、账期、凭据和逐次授权。发卡仍是规划。保留 [CH-0067 全局限制](docs/architecture/model-map.md#global-check)与[实际安排取证](docs/business/treasury.md#proof)。实际条款可得时按 [GX01～10](acceptance/trace.md#global-check) 复核旧单，C04 与接手遗漏未解，不据设计推定定版或经营许可。

**并行保留的商业取证**　[CH-0024](changes/0024-first-model/README.md) 已完成条件比较。实际材料可得时先核[机构直供和委托执行的可比条件](docs/business/commercial.md#offers)，按[首期测算](docs/business/economics.md#comparison)和[反例](acceptance/business.md#launch)重算。未选定实际主体或开通服务。

<a id="restart"></a>

## 换一个 AI 会话怎么继续

**宗旨**　建设可商业化运营的跨境支付产品，让一个人能长期驾驭整个系统。AI 承担主要研发工作，产品投入运营后也要在授权范围内持续承担日常运营工作。先走通收 USDT、按约确认 USD 权益、持有余额与银行出款。每一笔都要讲得清谁享有权益、谁承担责任、钱在哪里、异常如何安全恢复。负责人决定经营方向、商业承诺、风险边界和重大例外。具体见[研发与运营分工](docs/business/objectives.md#operating-model)。

**新会话首句，可直接复制**

> 请把 workspace_a1 作为唯一项目目录，先读项目根目录 AGENTS.md，再从 CURRENT.md 接手 OnerX。先读 D01 和 B09，按总图、统一商业模型、五组关系、组内模型的顺序展开，目标是让一个人能长期驾驭整个系统。AI 承担主要研发工作，后续也要承担日常运营。先核当前变更的状态和上次复审遗留。未闭合先续办，已闭合就按规划推进下一项。沿用 Nop 路线 B，按建模六问更新受影响的模型 JSON、领域原文、跨域契约和独立验收。对每项业务说明 AI 能持续处理什么、何时必须交给人、负责人离线或 AI 不可用时如何接续。完成后按 B08 和当次有效授权以独立空会话只读必要摘录审计，逐条核实，修正后另开空会话复审。把结论、未决项和下一步写回变更记录与 CURRENT.md。当前只做设计文档与结构化业务模型维护，不建业务工程、不跑样例、不操作真实资金。

1. 在新对话选择本目录。若默认工作区不同，先指定本目录的绝对路径。切换前核对前一会话已写回，避免同改。只读[当前变更索引](changes/README.md)中所需条目，确认版本和最近未闭合事项，不按编号大小猜进度。
2. 从[决定及未决项](docs/decisions.md#baseline)和[模型文件](model-studio/models/concepts/)定位[能力](docs/capabilities.md#map)、负责域、相邻使用方和原验收。定义与决定的权威位置见[组织规范](docs/engineering/organization.md#authority)。历史变更用于追溯，不替代现行规则。证据冲突先核实，只暂停直接受影响的判断。
3. 按[项目建模约定](AGENTS.md)和[建模与演进](#modeling)更新模型及相关原文。核正常、并发、失败、旧单与逆向，再按[审计规范](docs/engineering/audit.md#findings)留证。退出时交代本轮完成、留存风险和下个入口。首句里的审计请求仅在用户实际发送并授权时生效。

[剩余工作顺序](#plan) · [跨组交接](#behavior) · [参考实现条件](#construction)

## 已完成的设计范围

- OnerX 先设计 USDT 收单、按约形成商户美元权益、余额与银行出款。长期支持多经营主体、多产品、多渠道和多个商户经营单元。[D01](docs/decisions.md#d01) 已覆盖研发与后续运营，见[目标校正记录](changes/0016-operating-goal/README.md)。
- 现行文档 v0.69 已按[组织规范](docs/engineering/organization.md)归位。直接从[能力索引](docs/capabilities.md#map)进入[领域定义](docs/architecture/domains.md#owners)、[Nop 构造约定](docs/engineering/construction.md#source)和[独立验收](acceptance/README.md)。沿 Nop 技术路线 B 和[建设体系](docs/engineering/system.md)继续设计。历史材料只供追溯。
- 本目录含设计材料及本地模型工作台。模型结构检查仅校验设计文件。当前没有可依赖的业务应用工程、真实机构证据或投产批准。此前要求先不运行代码和样例。保持设计范围，不因“继续”创建工程、执行实验、接入外部服务或处理真实资金。

**A 组 · 总体业务完整性已完成文档设计。** 从[业务能力地图](docs/capabilities.md#map)查主线、扩展、预留边界和远期方向。变化依据见[参与方](domains/party/README.md#roles)、[商业安排与分账](docs/business/commercial.md#arrangements)、[收付款工具](docs/business/instruments.md)、[风险与盈利](docs/business/economics.md)。[BA01～BA42](acceptance/business.md)提供独立判断条件。A 组只确定业务范围与设计边界，未把所有能力承诺为首期开通。

| 组别 | 现在的位置 | 接下来要解决什么 |
|---|---|---|
| [B　资金与交易核心](#ledger) | 统一账务内核已有条件设计，[四项修正](changes/0010-ledger-checks/README.md)已独立复审 | 前两组已有关系、服务选择和动作资格的条件设计。沿[逐步核对](acceptance/usd-delivery.md#walk)查成交应收、美元入账与银行出款。再核真实业务依据和第五组缺口 |
| [C　软件构造与自主研发](#construction) | [建模与演进](#modeling)已有规范和账务检验，随五组同步 | 每组标出结构源、显式动作、角色、旧版影响和独立验收。五组合审时核查跨组遗漏 |
| [D　交付与商业运营](#operations) | 运营分工随业务模型设计，后续集中核对。真实需求、责任方与渠道证据可并行澄清 | 区分哪些缺口影响产品选择，哪些限制工程交付、结算与持续运营 |

B、C、D 是工作分组。C 沿用 [Nop 技术路线 B](docs/decisions.md#b02)。所有交付直接进入现有知识位置，不设临时目录。当前没有工程初始化、发布或经营授权。

<a id="plan"></a>

## 用同一笔商户资金检验各层设计

**第二组验收修正已关闭。** 原 SV01～22 全部保留，新增 SV23～34。[CH-0008](changes/0008-service-checks/README.md) 的[定向复审结论](changes/0008-service-checks/audit/resolution-02.md)覆盖合法恢复、范围外特约和新旧价格。四项预留仍禁用，未核工程和真实业务。

**账务修正已关闭。** [CH-0009](changes/0009-ledger-review/README.md) 覆盖 27 个事件和 24 条验收。[CH-0010 复审](changes/0010-ledger-checks/audit/resolution.md)通过四项修正。授信未启用，到期无新增申请时的主动发现、升级时限和责任人仍待 O02、O03。

**采用 [CH-0019](changes/0019-treasury-priority/README.md) 的顺序。** 要能向商户解释何时能用、能提多少、钱到了哪里。先接 [CH-0002](changes/0002-receipt/README.md) 和 [CH-0014](changes/0014-fees-allocation/README.md)。首条路径用[限定假设](docs/architecture/model-map.md#first-service)，不预设实际合同。每段有独立成果时按 [B08](docs/engineering/audit.md#when) 留证，共同成立的变化按同一业务结果合审。

| 顺序 | 要交付的结果 | 怎样识别还不能继续的分支 |
|---|---|---|
| 1　服务与资金责任 | 确定目标客户用途、承担方、USDT 控制权、权益和报价来源，核费用与风险。复用第一、二组及 TXN12 | O01、O02、O03 未决时明确可推演的假设，不能把实收自动当可卖、应付当可用 |
| 2　平台换汇和交割 | 沿 AST13、AST14 与 J07～09 核来源、批次成交、分次到账、部分匹配、费用和尾差 | 区分成交不足、交割未达及证据冲突。无依据不得挪用其他来源或改商户应得 |
| 3　美元兑现与头寸 | 沿 TXN12～13、ACC05、J10～13 核待用、可用、剩余和真实池。无垫付分支先行 | 同一份额不能再直付。释放依据及可付量分别说明，缺美元或限额时保留已承诺责任 |
| 4　同名银行提现 | 接 TXN16、18、AST10～12、J14～23。核目标版本、占用、一次许可、扣款、交付及退回 | O04、O08 分支未证不放行。未知按原引用查证，不重复发送或释放 |
| 5　逆向与经营核对 | 覆盖退款、退汇、差错与对账、对客进度、AI 离线续办和人工成本。接 TXN22、AST16～17、J24～27 | 查原交易、分录、外部证据及剩余责任，缺证标未结。成本或资格缺失不推断可经营 |
| 6　限定设计结论 | 用同一业务贯穿正常与异常，按 [首条服务](docs/architecture/model-map.md#first-service) 逐项列依据、禁用范围、缺口和可构造性 | 仅按证据给范围结论，未决事项与对应所需材料一起交接。授权后方可做参考实现、运行验证及独立接手对照 |

**继续方式**　1～6 属于同一条服务。条件明确的文档工作连续推进，不为普通设计选择逐项等待。仅受阻的分支留存，商业承诺、真实渠道、工程及生产分别按实际授权判断。交付后先收敛影响首条服务的缺口，再按真实需求选扩展。保留[全局合审](docs/architecture/model-map.md#baseline)与多主体、逆向、历史和权限反例。

**后移的工作**　[CH-0015](changes/0015-conversion-settlement/README.md) 分开保留 TXN15 商户自主兑换和 TXN14 抵扣。第三方付款、周期结算、复杂分账和路由待需求明确，授信、跨主体调拨、白标等按原限制。不得删去原有禁行条件或旧单解释。第五组仍追踪 [C04](changes/0012-architecture-review/audit/resolution.md) 的渠道停新增、旧单查证与退役证明。

**覆盖盘点**　[迁移前目录](docs/models.md#overview) 的 81 项按定义成熟度计数。既有[关系补审](changes/0011-relationships-review/README.md)、[架构复核](changes/0012-architecture-review/README.md)和[七项修订](changes/0013-review-followup/audit/resolution.md)按各自有效范围沿用。

<a id="modeling"></a>

## 各组共同使用的建模与演进规范

- **建模**　[九域写权](docs/architecture/domains.md#owners) → [域内对象与跨域契约](docs/architecture/modeling.md) → [Nop 原生模型和显式行为](docs/engineering/construction.md#model-choice)。[账务动作与声明](domains/finance/contracts.md)展示何时需要结构模型，何时保留明确行为。专用 XDef 仍是候选。
- **演进**　[权威位置](docs/engineering/organization.md#authority) → [变更与旧单](docs/engineering/evolution.md) → [变更索引](changes/README.md)。进入条目查当前状态，回到领域查有效语义。历史材料只用于还原当时情况。
- **检查**　[账务设计检验](records/reviews/modeling-ledger.md)把双来源、回执拆分与跨版本复用对照 [K01～K12](acceptance/evolution.md)。[CH-0001](changes/0001-modeling/README.md)记录本轮差异与证据。沿用既有业务决定，不据此批准真实终局或实现。

<a id="ledger"></a>

## B 组　统一账务内核及其构造设计

**组合验收**　[先行提交](acceptance/ledger.md#advance-commit)、[先行后提现与直付](acceptance/ledger.md#advance-use)、[许可前后降额](acceptance/services.md#permit-limit)、[部分回款与保护](acceptance/ledger.md#return)。原应付 1,000 转入 600 后，直付占用 300 包含在未结 400 内，可分 100。历史原答的数值偏差见[勘误](changes/0009-ledger-review/audit/resolution.md#correction)。

| 复核角度 | 从哪里接手 | 当前能判断什么 |
|---|---|---|
| 身份和写权 | [第 04 章](domains/finance/README.md)、[经济身份与动作](domains/finance/README.md#identity) | 义务、余额、预留、许可、凭证、证据的唯一写入方，及请求、外部事实与经济效果的区别 |
| 事件和凭证 | [J01～J27](domains/finance/README.md#matrix)、[双来源](domains/finance/README.md#protection)、[扣款与交付](domains/finance/README.md#execution) | 何时记账、哪些事实不生分录、相同份额怎样避免再次履约，区分交付前后退回、退款及更正 |
| 竞争与恢复 | [提交与恢复](domains/finance/README.md#commit)、[V01～V04](acceptance/scenarios.md#variants)、[多订单与共享池](docs/business/funds.md) | 两种来源与外部池分别保护，许可前后中断、部分进度和原引用恢复各有条件 |
| 重建和核对 | [历史与关账](domains/finance/README.md#rebuild) | 逐簿逐资产核对，同截点比较投影、在途、真实差错及总账映射 |
| 构造与独立判断 | [M1～M8 对应](domains/finance/construction.md#sources)、[AI 接手](domains/finance/construction.md#ai)、[L01～L24](acceptance/ledger.md) | 能由反例定位候选修改源、实际需要检查的角色和独立观察。所有结果停留在设计推导 |

**有效边界**　[O01～O08](docs/decisions.md#open) 与 [TECH02](docs/decisions.md#tech02) 状态未变。[受影响分支](domains/finance/README.md#limits)已标出。正式主体与责任、报价和可用时点、垫付、费用与损失、授权、机构终局、科目及运行版本均不能由演示数值确定。没有实际构建、故障运行、独立实测或生产结论。

<a id="behavior"></a>

## 收单、分配与跨组交接

[CH-0002 · 收单至美元应付](changes/0002-receipt/README.md) 已[完成定向复核](changes/0002-receipt/audit/resolution-02.md)。第一段的 10 项 TXN 和 3 项 AST 按[建模六问](docs/business/transactions.md#receipt)展开，以 [RC01～24](acceptance/receipts.md) 核订单、外部子项与应付三向追溯。当时 TXN01、10 和三项 AST 只覆盖本段。用 [M1～8](docs/business/transactions.md#receipt-impact) 找模型、行为与旧消费者。结合 [CH-0008 的旧费条件](changes/0008-service-checks/audit/resolution-02.md) 核[原计费与分配](docs/business/commercial.md#allocation)。

[CH-0014 · 费用、平台分账与伙伴分润](changes/0014-fees-allocation/README.md) 沿 [TXN09](domains/pricing-fx/README.md#txn09)、[TXN10](domains/inbound/receipts.md#txn10)、[TXN11](docs/business/commercial.md#txn11) 核原费、受益份额和原伙伴。查[联合提交](docs/business/commercial.md#allocation-cut)及 [Nop 单事务与影响核对](docs/business/commercial.md#allocation-impact)。[FA01～24](acceptance/allocation.md) 中重点查 [FA04 超限](acceptance/allocation.md#fa04)、[FA15 两币](acceptance/allocation.md#fa15)和三项共用的[恢复与权限 FA23、24](acceptance/allocation.md#recovery)。TXN14 尚未启用。[定向复审](changes/0014-fees-allocation/audit/resolution-02.md)和[补核](changes/0014-fees-allocation/audit/resolution-03.md)已完成。主线从 TXN12、13 接回平台的 AST13、14。

### 首条业务和全局合审共用的对照

先用首条收单和同名余额提现核三段。其余产品用作边界反例，完整变体留给各自范围和全局合审。各段直接引用模型与独立验收，反例不代替批准依据。未决条件只限制依赖它的分支。

1. **从应付到美元余额。** 区分付款报价、商户承诺、实际成交与交割。覆盖多订单分配、短款与未达、授信先行、分账退款、追偿和可用条件。沿 [J06～J13](domains/finance/README.md#j06) 及多订单推导落实逐步行为。
2. **从动款到终局。** 对照余额提现和应付直付、同名和第三方、共享与专用、手工和周期并发。沿 [T1～T4](docs/architecture/technology.md#payment)、[J14～J25](domains/finance/README.md#j14) 及[恢复验收](acceptance/recovery.md#recovery)核对原指令、查证、退回与冲突。
3. **从异常到账实核对。** 用 [J26～J27](domains/finance/README.md#j26)核对业务、外部账单、分户和总账，覆盖期间、纠错和重建。对照 [S09](records/S09.md) 与 [S10](records/S10.md) 的反例及适用前提，不继承旧实验的运行结论。

**B 组退出条件**　任取一份权益能反查来源、金额、责任、过账或不记账理由、剩余量、未决事项及最终去向。能判断重复、并发、迟发、部分完成和退回是否产生双重效果。真实政策缺口均注明受影响分支。

<a id="construction"></a>

## C 组同步推进　软件构造与 AI 自主研发

**已有基础**　[账务域的构造方案](domains/finance/construction.md)已经将 J 行与 M1～M8、独立预期及两次影响分析对应，覆盖部分解除和停用旧渠道两种变更，并对照 S07 的十二项反例。后续先复用这些映射，再补其他域及跨域缺口。 [架构复核的两条路径](changes/0012-architecture-review/audit/coverage.md)列出检索起点、文档能确认的结果和仍缺的工程证据。

**输入**　五组模型、B 组行为与验收、[Nop 边界](docs/architecture/nop.md)、[M1～M8](docs/engineering/construction.md#source)、[知识关联](docs/engineering/knowledge.md)、[自主权限](docs/engineering/development.md)和[建设体系](docs/engineering/system.md)。

| 具体交付 | 设计验收 |
|---|---|
| 用同一条变更检验两套规范 | 第一组已有[换签与撤权的影响分析](docs/business/relationships.md#impact)。第二组已有[产品、额度及价格变更核对](docs/business/services.md#impact)。第三组已有[新增账单证明与旧版回读](docs/business/transactions.md#receipt-impact)和[跨期计费与旧分配](docs/business/commercial.md#allocation-impact)的设计对照。可从能力反查到原定义、候选语义、模型、消费者、版本差异和未做项。只记录实际发生的变化 |
| 首条收单到出款的构造映射 | 从能力找到业务依据、域内源模型、显式行为、事务、派生物、实际需检查的角色与装配、受保护预期。区分候选与已有制品 |
| AI 任务输入和结果约定 | 明确 Describe、Effective、Explain、Impact、Verify 需要的最少输入、输出、缺失处理和禁止动作。说明哪些关系手工保留，哪些由 nop-code 和构建快照派生 |
| 两次影响核查及失效处理 | 对照渠道用途变化和付款未知恢复，覆盖删除、改名、过期索引、未识别资源、仅改模板和仅改配置。说明基线与候选如何合并、何时扩大检查 |
| 独立验收和建设体系自身的验证 | 跨域复核 [S07 的十二项反例](records/S07.md)和 [S08 的验证设想](records/S08.md)，逐项映射、补充或说明不适用。保留混合批次、意外分录、停用旧版等反例，划开实现、修改预期、执行验证和批准交付的权限 |
| 全新会话接手对照 | 以银行将单份回执拆为扣款和交付两份为题，对比有无任务上下文时对旧单、商户视图和最终装配的判断，比较关键遗漏、错误放行、人工时间、误扩大验证和工具维护成本。区分文档自查与实际独立会话证据 |

**C 组退出条件**　接手者能沿两种变更给出预期、修改源、受影响的消费者、拒绝与恢复检查、证据缺口及交付限制。能解释索引缺边为什么不能推导无影响。具体 Nop 版本、授权、构建能力与物理隔离需另有证据。

<a id="operations"></a>

## D 组条件设计　交付与商业运营

**同步考虑运营。** 以成交已确认、交割未达和银行结果未知为例，追踪谁发现、谁查证、谁裁决、谁在恢复后核对原案。把答案写回业务与运营位置。

**可并行澄清的商业事实**　面向潜在商户先明确首个产品的服务主体、客户用途、资产网络、目标账户与授权链、真实渠道确认及查证能力、报价成本和异常责任。区分需要外部证据的事项与可继续进行的条件设计。暂不假设某地已获经营许可，不主动联系机构或处理真实数据。

**输入**　[商户体验](docs/business/transactions.md#experience)、[贡献和人力](docs/business/economics.md#capacity)、[付款恢复](docs/operations/recovery.md)、[对账处置](docs/operations/reconciliation.md)及[验证与交付](docs/engineering/delivery.md)。按职责更新运营和交付文档。

| 具体交付 | 设计验收 |
|---|---|
| 机构协议与版本退出 | 取得原协议、适用范围、真实终局与迟发证据前保留条件设计。分开说明停新增、存量查证、兼容读取、历史解释与退役依据 |
| 商户接入与排障 | 说明契约、身份、沙箱、查询、通知重投、账单及差异反馈怎样协作。通知失败不重做原交易，查询仅见获准范围 |
| 异常与日常运营 | 从缺口、冻结、争议、追偿、退汇和机构失查定位影响面、权限、升级、责任与复核。分别列出 AI 可自主推进到有据结案的日常工作、由程序强制执行的规则、需要合格人员裁决的例外，以及[裁决后的续办与结果复核](acceptance/recovery.md#handoff) |
| 退出与业务连续性 | 说明商户、产品、主体、渠道或资产退出、负责人离线或 AI 不可用时如何限新增、持续查旧单、移交、复核和重开。保留备份恢复后核对外部动作的条件 |
| 成本与容量 | 把单笔和客户贡献、异常占比、[研发与运营的每周人工总投入](acceptance/services.md#capacity-cases)、误结与复开、超期积压、渠道容量及维护成本关联到扩量判断。缺真实基线时保留待测项 |
| 交付和开放判据 | 对照 [P15](records/P15.md) 的建设优先级，区分工程初始化、真实执行、限制放量、停止和恢复需要的证据。明确首个可验收范围、排除项和仍待决定的对应责任 |

**D 组退出条件**　能从一项服务判断是否具备进入工程的条件，日常事项如何持续处理、哪些决定须交给人，如何安全停止和验证恢复，哪些条件会限制商业开放。分别列明设计、实现、环境证据、人员安排和经营批准，不能据设计宣布已就绪或投产。

## 交接

**交接动作**　按[变更规范](docs/engineering/evolution.md#handoff)复核实际材料，条目内保存状态和首个未完成条件。主线改变时更新本页指针和后继。若只是核查或说明，不改变主线，不重复记录时间线。
