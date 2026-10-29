# GSC 未收录页面扫描日报 — 2026-10-30（第 42 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-29 第 41 轮](./indexing-scan-2026-10-29.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **核心桶零变化：23 收录 / 26 crawled 与昨日逐 URL 一致**——roadmap 掉出第 3 天维持原状，无新掉出、无新收录。趋势线：…→24→24→（中断）→23→23→**23**。
2. **今日 GSC API 分片级异常，unknown 抖动率异常高**：首轮 26 个「URL is unknown」（昨日 15、前日 12），4 轮重试后 18 个澄清、**8 个持久 unknown**。8 个全部位于昨日 discovered 桶且 last_crawled=Never，判定为 API 侧瞬时异常而非站点问题，忠实记入 unknown 桶。按 40/41 轮的单 URL 轮换规律（pyramid→pow 均次日自愈），预测明日多数自愈。
3. **pow-consensus 今日自愈翻回 discovered**——「单 URL 持久 unknown 次日自愈」规律第 3 次验证，但今天范围从 1 个扩大到 8 个，说明该异常与 GSC 服务端状态相关、与站点无关。
4. 23 存量全部稳固（volatile 持续持有；web3/phase/2 重爬 10-17 保持收录）。
5. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **23** | 23 | 持平 |
| Crawled - currently not indexed | 26 | 26 | 持平 |
| Discovered - currently not indexed | 32 | 39 | -8（移入 unknown） |
| URL is unknown to Google | 8 | 1 | +7（API 分片异常，见上） |

**掉出（0）**。**新收录（0）**。

**8 个持久 unknown（均为昨日 discovered、Never crawled，重试 3~4 次未澄清）**：defi-aggregators-yield、defi-lending-protocols、ethereum-layer2-rollups、evm-deep-dive、evolution-heartbeat-system、stablecoins-explained、utxo-model-deep-dive、account-model-vs-utxo。

## 三、解读

1. **unknown 桶 8 个不是真实回退**：判断依据有三——① 全部 last_crawled=Never，Google 从未抓取过这些 URL，不存在「掉出」可言；② 全部位于昨日 discovered 桶；③ 同日重试中 18/26 可澄清，且澄清与否与重试轮次强相关（越晚重试澄清越多），符合服务端缓存分片逐步恢复的特征。真正要盯的还是 indexed/crawled 两桶——它们与昨日逐 URL 一致。
2. **明日验证点**：若 8 个 unknown 明日大面积翻回 discovered，则「分片异常」判定闭环，且可把「重试上限」放宽到 3~4 轮；若持续 unknown 超过 3 天，才需要怀疑这些 URL 的 discovered 状态本身。
3. roadmap 掉出第 3 天：维持既有判断（索引侧重评落定，等通道恢复或站内权重变化），无新信号。

## 四、待用户决策项

1. **roadmap 抢救**（12 URL 清单首位，通道中断第 23 天）；
2. **内链模板**拍板；
3. 本地积压 13 个报告 commit（10-16 ~ 10-30），建议 review 后 push。

## 五、执行备注

1. 重试 4 轮共 6 次 API 调用；每轮结果落盘 `_tmp/r42-*.tsv`。
2. **流程教训（已入记忆）**：多轮重试时转录 TSV 出错两次（结果归错轮次），均被「重试目标必须处于 unknown 态」的顺序断言拦截，按上下文调用记录重写后通过——重试结果应每轮即时落盘，不要事后凭记忆合并。
3. 断言全部通过（sum=89、8 个 unknown 锚点、roadmap 维持 crawled、pow 翻回 discovered）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-29.json](./snapshots/indexing-2026-10-29.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 42 轮 · 无代码修复，报告本地 commit 不 push*
