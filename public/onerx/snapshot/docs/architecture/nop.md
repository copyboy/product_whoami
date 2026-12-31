# 专题　技术路线与 Nop 原生能力边界

[总览](../../README.md)　/　[技术架构](technology.md)　/　[业务知识与 nop-code](../engineering/knowledge.md)

**选择状态**　按 B 路线作为完整设计的前提，保留 A 作为技术基准、C 作为局部采用方案。下列上游定位沿用前期研究的[Nop 固定提交 45146e1c14](https://github.com/entropy-cloud/nop-entropy/tree/45146e1c14c111ac0ddae9707d25a90c2c7cfa15)，用于解释当时的设计依据。它不等同于最终依赖版本。本文不作当前版本、集成效果或商业使用条件的保证。

[当前的构造选择](../engineering/construction.md)按变化类型定位要改的源与实际观察点。这里保留方案理由和研究版本的边界。设计基线与生产选型的区别见 [B02 和 TECH01](../decisions.md#baseline)。

## 一　为什么选型判断发生了变化

| 维度 | A　标准 Java | B　Nop 原生构建和运行 | C　Nop 构建、Java 独立运行 |
|---|---|---|---|
| 意图如何落到软件 | 直接使用类型、代码、标准框架和契约 | 原生模型、差量、生成与 IoC 装配，Java 实现领域行为 | 利用模型展开与生成，转换成另一套运行体系的类型和配置 |
| 适用情况 | 行为逻辑为主，结构差异有限 | 主体、产品、渠道、字段、页面差异广泛，模型构造能被反复复用 | 能严格限定建模范围，例如少量协议、字段与资料生成 |
| 主要收益 | 调用链直接，工程通用性强，升级路径容易理解 | 一处定义可贯穿构建、运行、运营页面和影响分析 | 保持宿主独立，选择性利用构造机制 |
| 主要成本 | 相同知识容易重复散落，可能逐步自建平台 | 元模型设计、最终行为可见性、升级、授权及退出成本 | 模型与宿主之间的转换、适配和长期兼容可能变成主要工作 |
| 退出方式 | 保留清晰的领域边界与业务契约 | 保留独立业务语义、行为、数据和验收，能导出生效模型与映射 | 保留明确输入输出，限制生成器扩张 |

第一次比较重视单人排障和 AI 对常见技术栈的熟悉程度，因此局部引入模型的 C 有吸引力。后来加入两个前提，AI 是主要研发主体，并假设它能熟练理解 Nop。在这两个前提下，语法学习的权重下降，反复维护的模型转换、行为约束和跨层一致性的权重上升。若大部分结构都要模型化，C 可能要求一人同时维护两套运行语义，B 因此值得优先研究。

熟练程度不会消除叠加顺序错误、模板缺陷批量扩散、动作被意外覆盖、框架升级改变语义等风险。正式采用 B 前，要能从实际入口找到最终实现，解释每个关键模型的来源，恢复旧版本并核对真实使用条件。无法做到时应重新比较同样范围的 A 或 C。

## 二　构造链及差异管理

```mermaid
flowchart LR
    S["源定义和手写行为"] --> V["VFS 解析与 XDSL 展开"]
    V --> E["合并结果与业务约束检查"]
    E --> G["模板与派生产物"]
    G --> R["角色装配与实际服务入口"]
    E --> R
    R --> B["版本化制品及生效清单"]
    K["生效的签约、授权与策略"] --> A["运行时选择"]
    B --> A
    A --> T["交易证据及决策快照"]
```

| 差异来源 | 优先承载位置 | 防止越界 |
|---|---|---|
| 字段、协议、结构和页面 | 域内原生模型，必要时扩展 XDef 与 XDSL | 展开后复查语义、冲突、顺序与实际产物 |
| 经营主体、价格、开通与授权 | 有审查记录的业务数据和决策版本 | 按范围与生效期选择，不能用最后一个覆盖层自动放宽 |
| 资金动作、状态迁移、事务 | 显式 Java 领域行为，由有限入口调用 | 动态模型、模板和通用操作不得替代受保护行为 |
| 已发生的交易、执行和记账 | 持久化事实与证据 | 最新模型不能重新定义旧事实 |

Delta 用于有稳定继承关系的结构差异。避免按每个商户、主体和产品组合发布一套模型。差量层次、加载顺序、后处理与模板都可能影响行为。保留源路径、逻辑资源路径、依赖组合、覆盖顺序、生效内容、装配角色、动作及最终处理实现。XDef 的结构校验之后仍要检查业务条件与不可覆盖约束。

## 三　原生模块如何取舍

下表的链接保留上次源码走读定位，左栏是候选技术入口，右两栏是 OnerX 的职责设计。

| 上游技术入口 | 复用范围 | OnerX 必须掌握的部分 |
|---|---|---|
| [模型注册](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-kernel/nop-xlang/src/main/java/io/nop/xlang/initialize/RegisterModelCoreInitializer.java#L14-L30)、[资源管理](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-kernel/nop-core/src/main/java/io/nop/core/resource/component/ResourceComponentManager.java#L136-L156) | VFS、原生模型注册、装载、缓存和来源诊断 | 模型归属、适用范围、版本及禁止覆盖项 |
| [DslNodeLoader](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-kernel/nop-xlang/src/main/java/io/nop/xlang/xdsl/DslNodeLoader.java#L76-L115)、[XDslExtender](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-kernel/nop-xlang/src/main/java/io/nop/xlang/xdsl/XDslExtender.java#L82-L115) | XDef、XDSL、差量展开 | 展开后的机构约束、字段单位、资产兼容性及冲突处理 |
| [XCodeGenerator](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-kernel/nop-codegen/src/main/java/io/nop/codegen/XCodeGenerator.java#L77-L95) | 模板和重复结构生成 | 可重现的输入与输出、模板版本，分离手写扩展 |
| NopIoC、[BizObjectBuilder](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-service-framework/nop-biz/src/main/java/io/nop/biz/impl/BizObjectBuilder.java#L157-L186)、[BizObjectBuildHelper](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-service-framework/nop-biz/src/main/java/io/nop/biz/impl/BizObjectBuildHelper.java#L66-L103) | 组件装配、BizModel 入口及动作构造 | 逐角色核对谁可调用什么、最终处理实现和覆盖路径 |
| [XMeta → GraphQL](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-service-framework/nop-graphql/nop-graphql-core/src/main/java/io/nop/graphql/core/schema/meta/ObjMetaToGraphQLDefinition.java#L52-L97)、[CRUD 初始化](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-service-framework/nop-biz/src/main/java/io/nop/biz/crud/CrudBizInitializer.java#L76-L85) | 内部查询、低风险维护界面 | 对外契约独立，资金账户、分录、状态和凭据禁止通用写入口 |
| [nop-auth](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-auth/nop-auth-service/src/main/java/io/nop/auth/service/entity/NopAuthUserBizModel.java#L272-L290)、[ORM 数据过滤](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-persistence/nop-orm/src/main/java/io/nop/orm/filter/DataAuthEntityFilterProvider.java#L26-L39) | 身份和通用数据权限机制 | 主体、商户、授权链、受益人、用途与实际操作范围。另查导出、SQL、批量路径 |
| [NopORM 会话](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-persistence/nop-orm/src/main/java/io/nop/orm/session/OrmSessionImpl.java#L189-L223)、[SQL-Lib](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/docs/dev-guide/orm/sql-lib.md#L22-L39)、[事务模板](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-persistence/nop-dao/src/main/java/io/nop/dao/txn/impl/TransactionTemplateImpl.java#L242-L275) | 普通实体、参数化查询、事务传播 | 指定最外层事务，锁定实际资金范围，核对唯一性和提交结果 |
| [RuleManager](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-rule/nop-rule-core/src/main/java/io/nop/rule/core/execute/RuleManager.java#L34-L62)、[规则模型读取](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-rule/nop-rule-dao/src/main/java/io/nop/rule/dao/model/DaoRuleModelLoader.java#L103-L124) | 按需复用规则装载、决策表和执行机制 | 哪些规则可以组合、优先级、拒绝条件、历史与当前授权 |
| [NopWorkflow](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-wf/nop-wf-core/src/main/java/io/nop/wf/core/engine/WorkflowEngineImpl.java#L221-L245) | 审批、补件、人工任务 | 审批仅产生决定，执行前重新检查资金、权限及期限 |
| [NopJob](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-job/nop-job-local/src/main/java/io/nop/job/local/LocalJobScheduler.java#L265-L297)、[NopBatch](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-batch/nop-batch-core/src/main/java/io/nop/batch/core/impl/BatchTask.java#L181-L204) | 时间触发、分段、进度 | 周期身份、明细幂等、重入、部分完成和恢复责任 |
| [NopRetry](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-retry/nop-retry-engine/src/main/java/io/nop/retry/engine/impl/RetryEngineImpl.java#L277-L325) | 幂等查询、唤醒及通知 | 资金执行权、未知结果、迟发与终态证据。不得通用重试外发 |
| [NopRecord](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-format/nop-record/src/main/java/io/nop/record/model/RecordFileMeta.java#L49-L103) | 机构文件布局和记录解析 | 账单完整性、原始证据、去重、匹配及差错 |
| [凭据接口](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-credential/nop-credential-api/src/main/java/io/nop/credential/api/ICredentialProvider.java#L10-L39) | 在符合机构凭据约束时评估使用 | 渠道与主体隔离、签名权限。模型只存引用，不可导出密钥采用外部签名边界 |
| [NopWeb / AMIS](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/docs/dev-guide/quarkus.md#L103-L153)、NopReport | 运营查询、受控维护及派生报表 | 商户体验与契约、报表数据范围、资金命令和审批保持清晰边界 |
| [NopAutoTest](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-autotest/nop-autotest-core/src/main/java/io/nop/autotest/core/execute/AutoTestCaseResultChecker.java#L73-L97) | 结果比对和数据观察 | 受保护的预期、真正独立的外部效果核对和故障恢复证据 |
| [nop-code 模型适配](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-code/nop-code-service/src/main/resources/_vfs/nop/code/beans/app-service.beans.xml#L18-L37)、[资源影响分析](https://github.com/entropy-cloud/nop-entropy/blob/45146e1c14c111ac0ddae9707d25a90c2c7cfa15/nop-code/nop-code-service/src/main/java/io/nop/code/service/graph/NopCodeResourceGraphBizModel.java#L167-L217) | 隔离环境中的符号、资源依赖与影响查询 | 商业依据、能力关联、装配验证、检查覆盖缺口 |

## 四　首期自建边界

跨域共享只保留稳定的金额与资产类型、可信调用上下文、生效定义引用，以及保证关键约束的交付检查。业务价值高而无法从框架推断的内容归各自领域，包括责任关系、报价承诺、动款授权、资金预留、真实执行证据、清分对账及恢复。

不为每个原生组件再包一层同构接口。暂缓独立领域平台服务、通用交易 DSL、万能工作流、自定义 ORM、自建任务平台、常驻 AI 管理中心与白标引擎。结构有真实重复时提炼模型，关键副作用继续使用清晰的程序表达。

## 五　正式选型的判据

判断 B 的长期收益时，对比相同业务范围和验收条件下的人类解释、检查、排障、升级与维护时间。单次生成速度和文件数量不能说明收益。核对实际依赖组合、许可证与商业使用安排、生成物使用条件、升级兼容、宿主装配、监控诊断和数据可迁移性。需能说明平台切换时哪些对外承诺、历史事实和验收依据保持有效。

## 六　为什么同一组路线会得到两次排序

[第一次比较 N04](../../records/N04.md)关注引入成本、常规排障和生态熟悉度。[第二次比较 N05](../../records/N05.md)让熟练使用 Nop 的 AI 成为主要实施者。真正影响判断的是人需要处理多少次跨层不一致，以及两套运行机制长期并存的代价。以下还原两轮讨论的敏感性分析，数字全部是假设，不代表工时统计。

一年相对 A 增加的人工小时 ＝ 初始投入 ＋ 12 × 月额外维护 － 12 × 月同类变化次数 × 每次节省的人工小时。负值表示节省。只算能受益的变化，不能把每个提交都记成一次收益。

| 条件 | B | C | 含义 |
|---|---|---|---|
| 初始投入、月维护、每次节省 | 72 小时、6 小时、0.5 小时 | 24 小时、2 小时、0.25 小时 | 设每月 20 次变化 |
| 上述条件下一年相对 A | 多 24 小时 | 少 12 小时 | 局部复用有优势。每月 32 次时 B、C 都少 48 小时 |
| 仅将两者初始投入降到零 | 少 48 小时 | 少 36 小时 | 这是熟练假设的一个极端，用于隔离变量 |
| 零初始投入，B 每次仅比 C 多省 5 分钟 | 每月多维护 4 小时 | 比较基准 | 每月超过 48 次才足以抵消。熟练度本身不能保证 B 获益 |

**决策出口**　同一项渠道变化、同一项账务行为修改，比较定义到生效解释、失败定位、人工复核、迁移及修复所花的时间。若差量只对少量表单有利，优先评估 C 的窄边界。若关键行为不可解释，优先回到 A 的显式路径。B 的价值在于同一份结构变动能贯穿实际消费方，且人仍可检查。两轮讨论都没有给出已测工时或正式选型批准。

## 七　沿五条调用链检查真实边界

以下均据[固定版本研究附稿 S07](../../records/S07.md)中的源码定位整理。**观察**限于该快照。**设计**是 OnerX 应增加的限制。具体版本接入时需对最终装配重新取证。

### 1．模型怎样变成生效行为

```mermaid
flowchart LR
    A["模型发现与加载器注册"] --> B["逻辑路径选中物理资源"]
    B --> C["读取 schema 与扩展关系"]
    C --> D["展开、后处理与结构校验"]
    D --> E["冻结或缓存已加载模型"]
    D --> F["模板生成与编译"]
    E --> G["运行角色与最终动作"]
    F --> G
```

观察来自 RegisterModelCoreInitializer、ResourceComponentManager、DslNodeLoader、XDslExtender 和 XCodeGenerator。要分清 VFS 选中了哪个文件、模型内部如何扩展、模板如何生成、运行时选了哪个组件。检查 `x:extends`、生成的扩展、当前节点及后置扩展时保留真实展开次序。支持冻结的模型可被冻结。模板存在编译前后不同入口，不能只对最终文件做一次差异比较。

设计要求在构建时记录逻辑路径、物理来源、片段、加载器、扩展顺序、模板版本、依赖组合、输出摘要和角色。对相同输入的两次干净构造比较规范化结果，解释时间戳等非业务差异。资源缺失、两层同时修改受保护字段、输出找不到源片段时，相关制品不具备交付依据。商户即时授权留在运行期，防止一次缓存命中沿用旧授权。

### 2．模型声明与实际可达动作

BizObjectBuilder 构造操作时先取模型动作，再合入 Java 默认动作。BizObjectBuildHelper 的合并条件可能让同名动作继承缺失的实现、参数、授权、复核或 MFA。后续初始化器和后处理还有机会追加 CRUD。BizObjectImpl 的内部动作与外部操作查询需要分别观察。构建过程中某些缺实现的情形只有日志可见。

每个角色生成一份可达操作清单，核对对象、动作、操作类型、输入输出字段、调用身份、范围条件、复核、最终处理器及装饰链。对比前后变化，逐项解释新增能力及权限缩小或放宽的原因。仅看 XBiz、隐藏按钮或启动成功都不能证明动作隔离。缺实现、绑定不明、通用写入触达资金对象时阻断相关入口。还要从批量、导入、内部任务、GraphQL 和直接调用路径做反向检查。

| 受保护的行为名称来自 N06 | 责任域 | 必须保留的业务约束 |
|---|---|---|
| ReserveFunds、ReleaseReservation、CaptureReservation | finance | 有权账户、原预留、剩余份额、唯一效果和证据条件 |
| PostJournal、ReverseJournal | finance | 指定记账依据、主体和资产平衡，冲正关联原凭证 |
| AuthorizeExecution | rail 协调 control、outbound、finance | 当前授权、[按来源核实保障](../business/funds.md#protection)、外部占用、原引用和一次许可 |
| ConfirmExternalResult | rail 采信，业务域及 finance 按职责推进 | 完整证据、原指令及冲突检查。不可由任意客服录入结果后直接扣账 |

这些名字标识受保护行为，不承诺七个公开接口。外部只能发起受限业务用例。动态同名覆盖、临时脚本、通用后台和规则表达式都不得取得资金行为的实现权。

### 3．一项规则如何被选中与回看

RuleServiceHelper 解析资源版本，RuleManager 获取并复用执行对象，RuleServiceImpl 处理输入与命中上下文。历史研究发现 DaoRuleModelLoader 带有启用条件，即使传入明确版本，已停用规则也未必可以再读取。所以仅存一个版本号不足以解释历史。

先由 product、control 选定主体、服务、动作、单元及时间。简单的禁止和交集保持显式逻辑，复杂且独立变更的决策表才交给 NopRule。每条规则只设一个有效发布源。保存 DecisionEvidence，含实际定义或不可变制品引用、版本摘要、受限输入、命中项、拒绝或通过原因、决定时间和实现标识。原规则停用后应能解释旧单，同时拒绝用旧规则取得新许可。人工审批由 Workflow 留证，发起外部动作时重查当前授权。

### 4．事务、任务、重试为什么分别看

| 历史源码行为 | 可能误判 | OnerX 边界 |
|---|---|---|
| TransactionTemplateImpl 的同步和异步路径参考 NopException.shouldRollback | 业务返回失败或抛异常，就假定一定未提交 | 确认最外层所有者、异常类型、调用者吞错和失败返回值，独立读取最终库状态。覆盖异步、GraphQL 及外层开启事务的路径 |
| 多数据源组逐个提交，afterCommit 是进程内回调 | 认为可跨库原子提交，或提交后必能发任务 | 原子事实集中于一个事务资源，和任务一起落库。回调只可加速唤醒 |
| Job 失败桥接可以按 jobFireId 创建重试 | 把调度触发当成一笔业务 | 任务触发、业务指令、机构原引用分开。重跑和补跑回到同一业务身份 |
| Retry 已完成记录可能返回成功且结果为空，死信可调用原服务 | 将空返回当成银行已付，或直接重做出网 | 只开放按原引用查证或再次唤醒。真实付款结果取自受信机构证据 |
| Batch 记录运行与分段进度 | 以批次成功替代全部明细履约 | 各明细有自身幂等、剩余、终态、异常与原引用。只推进允许处理的部分 |

在提交前中断、提交后许可丢失、重复唤醒、死信重放、银行已扣和证据入库后中断等位置，分别核对业务记录、账户预留或应付占用、实际银行请求和最终分录。完整结果条件见[第 07 章](technology.md)和[第 09 章](../engineering/delivery.md)。

### 5．分析与验证如何避免自我证明

ResourceComponentManager 的依赖、模型适配器解析、资源图和代码调用图属于不同观察。XBiz 能独立读取时仍可能缺少加载依赖边。[知识专题](../engineering/knowledge.md)说明如何分别核对文件、边和最终绑定。NopAutoTest 可协助记录和比较结果。若预期来自首次输出，或只比较返回的首条记录，就可能把多出的一笔分录当成正确。验收需要按原引用独立核对全部记录、总笔数、总额与禁止出现的外发。原研究的十二项反例见 [S07 第 5 节](../../records/S07.md)。

## 八　自建范围经过了哪些收缩

| N06 的候选表达 | N07、N09 后的设计落点 | 何时才增加专用能力 |
|---|---|---|
| ProductDefinition | 产品目录和主体供给用领域数据、ORM、XMeta。开通与条件按业务版本解析 | 已有表达导致同一结构在多处重复且无法可靠关联 |
| ChannelDefinition | rail 域内复用渠道与字段定义，保留协议版本、动作、原引用映射和查证方式 | 多家渠道反复产生相同结构，证实能一次修正多个消费方后再增加 XDef |
| PolicyDefinition | 简单决策用受限代码，决策表按需使用 NopRule | 多种策略需统一解释时先共享证据结构，不扩展任意脚本 |
| ScenarioDefinition | 独立业务预期、既有测试设施和观察记录 | 重复组织成本有证据后再提炼数据格式。预期不能与实现同源生成 |

nop-config 仅评估非敏感运行参数。nop-dyn 的运行时结构变更不进入资金路径。nop-message 在已有可靠投递不足时再评估，nop-tcc 不承担真实银行动作的一致性。nop-metadata 和 nop-graph 按检索需求评估。nop-ai 可辅助研发，nop-code 可服务离线分析。两者均不持有资金执行权。凭据接口是否可用取决于机构所需的签名边界。

正式选择前应把上游仓库说明、实际依赖的许可文件、构件元数据及生成物条款逐项核对。前次研究提出过口径差异，不能推出商用许可结论。退出演练需要能够取出领域数据、旧版生效模型、资金行为定义与验收预期，替换宿主后仍可解释历史交易。
