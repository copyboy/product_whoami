# GSC 未收录页面扫描日报 — 2026-11-02（第 45 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-01 第 44 轮](./indexing-scan-2026-11-01.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **净 -1：19/89（21.3%），`/blog/team-performance-management/` 掉出**（索引侧重评型：原 10-20 收录 + Breadcrumbs 富结果，last_crawled 未变却被撤索引裁决）。**一周内第 5 个掉出，索引 24→19（累计 -21%）**。
2. **掉出进入「批次复检」阶段**：掉出的 5 页 crawl 时间分布 9-25 ~ 10-20，说明 Google 正按抓取批次从旧到新复检索引存量。**下一批风险敞口：10-22 ~ 10-20 前后收录的 unlocking-ai、/blog/、team-perf 同期页**；web3/phase 系列（10-27~10-31 最近重爬通过）暂时最安全。
3. **about 连续第 2 次重爬被拒**（10-30、11-01）——新版内容被系统性否定，从「疑似内容问题」升级为「确认内容问题」，补正文建议请尽快拍板。
4. mysql-btree 第 3 次重爬被拒（10-24、11-01）；roadmap 掉出第 6 天、workplace-sop 第 3 天、digital-tools 第 2 天均未恢复。
5. 14 个首轮 unknown 经 3 轮重试全部澄清，unknown 桶清零。
6. 45 轮趋势：…→24→23→21→20→**19**。抢救清单通道中断第 26 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **19** | 20 | **-1（team-perf）** |
| Crawled - currently not indexed | 30 | 29 | +1（team-perf 移入） |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 14 全部澄清） |

**掉出（1）**：`/blog/team-performance-management/`。**新收录（0）**。

## 三、解读

1. **复检波及面在扩大**：team-perf 是带 Breadcrumbs 的「优质」存量页，连它都被撤——复检不看富结果标签，只看当前权重水位。剩余 19 存量按最近重爬时间分层：安全层（10-27 后重爬通过：phase/1~5、chinaneighbor）、观察层（10-17~10-22：volatile、cache、cloudflare、constraint、query-opt、kafka、unlocking-ai）、危险层（9 月 crawl 未复检：/blog/ 9-30、dao-gov 9-17、flash/flash-loans 9-09、digital-tools 前身批 9-05、web3/report 9-05、kafka 9-22）。
2. **衰减曲线外推**：近 5 日 -1~-2/天的速度若无干预，两周后存量将跌至 10 左右。所有已交付的方案（内链模板、Build Log 内容、about 补正文、抢救清单）没有一个需要再等数据——数据已经完全充分，只差执行。
3. about 补正文的具体方向重申（43 轮建议）：200~400 字正文叙述（职业经历、写博客的动机、Web3 学习主线），把页面从「链接聚合」变成「有主叙的作者页」。

## 四、待用户决策项（全部到期）

1. **内链模板拍板**——第一优先级，方案已就绪（`RelatedArticles.astro`，等点头即可实施）；
2. **Build Log 内容 push**——本地已有 13 项目盘点文 + 5 项目页待核对上线；
3. **about 补正文**——确认方向后我可以起草；
4. 抢救队列 **16 URL**（新增 team-perf，通道中断第 26 天）；
5. 本地积压 16 个报告 commit（10-16 ~ 11-02）待 push。

## 五、执行备注

1. 批次 8 首次调用 30s 超时，重试即成功；14 个 unknown 分 3 轮重试全部澄清。
2. 每轮结果即时落盘 `_tmp/r45-*.tsv`；状态文件 python 重建 + 断言全过（掉出锚点、4 个既有掉出维持、unknown 清零）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-01.json](./snapshots/indexing-2026-11-01.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 45 轮 · 无代码修复，报告本地 commit 不 push*
