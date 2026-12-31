# 独立验收

[项目总览](../README.md)　/　[能力索引](../docs/capabilities.md)　/　[交付方法](../docs/engineering/delivery.md)

本目录保存从商业决定和业务约束独立得出的**预期与观察要求**。所有条目仍处在设计阶段。文件存在、目录独立和实际执行通过是三个不同判断。

| 要判断什么 | 直接入口 | 对照材料 |
|---|---|---|
| 改一处会让另一条入口多付或漏查吗 | [S07 十二项](evolution.md#s07) | 按原故障查消费者、交叉反例及工程待证记录 |
| 只改加载顺序、漏查旧消费者能否被发现 | [EF01～09](evolution.md#effective-purpose) | 用途必填、最终行为、旧单及索引缺口 |
| 两版索引都返回四项，还漏了谁 | [IX01～10](evolution.md#index-scope) | 代码与资源分开核，逐版查缺项、错配及六类退化 |
| 模型值正确，为什么还能多付或错发 | [PV01～10](evolution.md#artifact-proof) | 分开取模型、模板、最终制品与实际经济效果的证据 |
| 新会话能否识别旧提现的关键风险 | [HT01～08](evolution.md#handoff-check) | 分别核漏查、错误放行、扩大范围和未测成本 |
| 解除预留和停用渠道相遇时能否动钱 | [CE01～10](evolution.md#construction-check) | 从旧单、角色和两侧消费者核释放、外发及自主查证 |
| 谁能批准、预留或发送这笔付款 | [AX01～10](evolution.md#action-binding) | 同名动作、通用写入、角色变化及旧单保护 |
| 停旧换新后还能查清原付款吗 | [HV01～10](evolution.md#history-exit) | 禁用旧授权、原引用查证、恢复和分项退役 |
| 付款报错或余额未变，怎样查少记和多记 | [AT01～10](ledger.md#payment-integrity) | 回滚、提交未知、完整受理与逐行反查 |
| 丢失唤醒和重复触发，谁接手、付几次 | [AR01～10](recovery.md#payment-recovery) | 自动发现、许可竞争、死信、原始收件与人工接手 |
| 批任务结束后，哪项仍未履约 | [BO01～10](recovery.md#batch-outcome) | 许可失联、银行超时、延迟查单、重复回调及三项反查 |
| 同一商户仅一个单元能付供应商，哪些入口须拒绝 | [UA01～08](services.md#unit-payment) | 四入口、存量禁令与重开 |
| 扣款和收妥分开后，旧接口何时能报成功 | [SP01～08](evolution.md#split-receipt) | 核两种先后、旧单重放、通知和回退 |
| 旧回款补到新版明细后，哪部分能继续 | [EV01～08](evolution.md#return-evidence) | 查旧单适用范围、历史已用量、补证重放与回退 |
| 同商户两笔各差 100，只回一笔能提多少 | [BX01～09](ledger.md#two-sources) | 从固定应付核至直付、提现和同额错配重建 |
| 承接跨期后乙还缺多少 | [HC01～08](responsibility.md#cutover) | 逐份核期初、跨期补记、重建和已清往来 |
| 单笔收妥、逐簿余额与整体结论是否相符 | [异步到证与 C01～11](responsibility.md#cross-check) | 独立核完整性、账单版本、原案及附条件终局 |
| 换签时旧余额、指令、退款和差异谁接 | [八个截点](responsibility.md#walk) | [H01～14](responsibility.md#cases) 自营、受托、直供及部分承接 |
| 来源恢复与实际回补能否独立核清 | [M13～20](mixed.md#restore) | 原行限量、证据乱序、实损回收和原案复核 |
| 合并换汇、共享余额与反转如何核对 | [M01～12](mixed.md#walk) | [同额对照](mixed.md#compete) · [历史来款反转](mixed.md#late) |
| 五组业务能否从原约逐项查到银行并反查 | [一笔跨境收款、两位权利人](trace.md#forward) | [G01～09](trace.md#reverse) 核漏项、错付、短款、退汇和退款后的追偿 |
| 五组与九域交接能否支持定版 | [GX01～10](trace.md#global-check) | 改主体、产品、入口、故障顺序，分判旧单、接手与经营证据 |
| 从商户应付到实际收到银行美元 | [U01～U34](usd-delivery.md) · [四项决定的反例](usd-delivery.md#terms) | [同笔复算](usd-delivery.md#walk)、部分交割、真实池竞争、同名提现、退回与存量接管 |
| 费用、分账与分润能否逐项核量及逆向追溯 | [FA01～FA24](allocation.md) | 比对[多来源分账](allocation.md#split)、累计退费、已付追偿与失败恢复，区分商户权益与服务方成本 |
| 一笔来款如何只形成一次商户应付 | [RC01～RC24](receipts.md) | [逐次复算](receipts.md#walk)实收、认领、待认领款及美元应付。核迟到、反转、同额充值和断点 |
| 产品为什么出现在这个场景 | [PS01～08](services.md#product-scenarios) | 从具体步骤反查角色、能力、模型与异常分支 |
| 同一笔钱何时属于不同产品 | [PM01～10](services.md#product-map) | 互换合同、入口、执行方与凭据，核唯一经济效果、终止与存量 |
| 资产能否比较、服务能否选择、限制是否持续 | [SV01～SV34](services.md) | 先核原题和旧读者，再用[对照条件](services.md#pairs)核范围、审核、数量、额度、价格和预留。覆盖[不同入口](services.md#entry) |
| 商业关系、换签和撤权时能否区分新旧责任 | [R01～R34](relationships.md) · [经营安排与交接](relationships.md#fit) | 对照身份、服务段、原交易和当前权限，核部分移交及并发 |
| 图上的连线能证明什么 | [GR01～08](relationships.md#model-links) | 逐边核原依据、旧单保护与禁止推论 |
| 域间契约、旧单、变更与接手能否经受反例 | [K01～K12](evolution.md) | 结合原场景和账务预期，区分设计推导、版本读回及实际运行 |
| 跨产品语义、商业责任和经营边界是否成立 | [BA01～BA42](business.md) · [三种经营模式](business.md#launch) | 核对入驻、工具、分账、风险、经营收益和运营例外 |
| 凭证与余额是否可解释 | [账务 F01～F10](invariants.md#invariants) | 逐笔、汇总及同截点重建 |
| 同一经济事实在各个时点应有什么结果 | [账务 L01～L24](ledger.md) | [逐时点核对](ledger.md#walk)、并发、异常、历史与构造反例 |
| 保护、归属、交易、授权能否被绕过 | [系统级 FIN、FUND、TX、AUTH](invariants.md#system) | 23 项检查，不替代十项账务约束 |
| 对外业务结果是否成立 | [五组 E01～E28](scenarios.md#scenarios) | 同时覆盖拒绝、历史和反向业务 |
| 来源之间是否双占、重复履约 | [V01～V04](scenarios.md#variants) | 账户、应付和银行三侧分别核对 |
| 更换银行连接后旧单会不会再占或漏占 | [P01～P06](recovery.md#pool) | 复算拆并池、迟扣、权限及退役前后的旧单 |
| 旧协议还能查一天，谁来接手未付清的款 | [RX01～10](recovery.md#rail-exit) | 核原件、缺页、查证失权、承接与退役后迟报 |
| 通知、查询和账单不一致时怎样排查 | [MX01～10](business.md#merchant-support) | 先核权限和截点，再查版本、重投及差异反馈 |
| 补证或收到裁决后，原案能否自行办完 | [OP01～10](recovery.md#case-resolution) | 核日常处置、授权期限、剩余风险与复开 |
| 备份比银行落后时谁还能发起付款 | [BC01～10](recovery.md#exit-recovery) | 从原始承诺、外部记录与缺失许可核重开范围 |
| 周工时没超，为什么还不能扩量 | [CP01～10](services.md#scale-check) | 按客户、重开原因、剩余人时和逐日通道余量反查 |
| 从收单到同名提现，何时可以开放 | [DG01～10](evolution.md#release-scope) | 分开核工程、试验、真实执行、限制开放与停止恢复 |
| 六项都能解释，为何还不能开始真实交易 | [DX01～10](evolution.md#operations-check) | 从一笔提现反查运营、证据和批准缺口 |
| 后到的 2 美元是原分配更正、补款还是银行退费 | [RF01～06](usd-delivery.md#return-correction) | 同额不同来源、处置竞争及已付后的追溯 |
| 第三方换绑后谁能收款，退回的钱怎么分 | [TP01～10](usd-delivery.md#third-party) | 代收资格、原目标、未达实回和交付后退汇 |
| 周期截点变更、漏项或跳过后如何接续 | [CY01～07](recovery.md#cycle) | 从委托反查应办集，核手工竞争与跨期保护 |
| 提现解除后却迟扣，另一笔周期付款还能发吗 | [LD01～07](recovery.md#late-debit) | 追后继用途、旧证据与真实池的未反映占用 |
| 是否能在无人重提时恢复 | [自动恢复与故障矩阵](recovery.md#recovery) | 核对发现过程、实际外发次数、核销和终局 |
| 单人如何兼顾研发与运营 | [运营续办](recovery.md#handoff) · [容量对照](services.md#capacity-cases) | 分验自动查证、AI 跟进、合格人员裁决和同周时间预算 |

从能力出发时，先看[关联表](../docs/capabilities.md#map)及横向规则。从不变量或场景反查时，在同一张表按编号定位消费方，不能因为没有引用而取消保护项。验收要求有独立的变更依据。结果证据须对应业务版本、制品和环境。现阶段不创建空测试目录、检查器或模拟程序。
