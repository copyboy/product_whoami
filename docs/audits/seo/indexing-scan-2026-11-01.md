# GSC 未收录页面扫描日报 — 2026-11-01（第 44 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-31 第 43 轮](./indexing-scan-2026-10-31.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **净 -1：20/89（22.5%），`/blog/digital-tools-integration/` 掉出**——昨天（10-31）重爬后被拒（原 9-05 收录，保持近两个月）。这是**本周第 3 个重爬拒绝型掉出**（about 10-30、digital-tools 10-31，此前 roadmap/workplace-sop 是索引侧重评型）。
2. **本周（10-28 ~ 11-01）存量掉出累计 5 页，索引 24→20**：roadmap、workplace-sop（索引侧）+ about、digital-tools（重爬拒）+ 5w2h（10-24 复检淘汰）。权重衰减明确在加速，且重爬型掉出开始蔓延到普通文章页。
3. 既有掉出全部未恢复：about、workplace-sop、roadmap（第 5 天）维持 crawled-not-indexed。
4. 19 个首轮 unknown 经 3 轮重试全部澄清，unknown 桶清零。
5. 44 轮趋势：…→23→23→21→**20**（周四起连续 4 个交易日下行：24→23→21→20，周跌 17%）。抢救清单通道中断第 25 天。
6. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **20** | 21 | **-1（digital-tools）** |
| Crawled - currently not indexed | 29 | 28 | +1（digital-tools 移入） |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 19 全部澄清） |

**掉出（1）**：`/blog/digital-tools-integration/`。**新收录（0）**。

## 三、解读

1. **掉出结构变化值得警惕**：本周前两个重爬拒掉出（about）可解释为「新版内容首抓被拒」，但 digital-tools 是**收录保持近 2 个月的老页**被重爬拒绝——说明重爬拒绝不再针对特定页面，而是全站权重水位下降后「重爬即重新裁决、裁决趋严」的系统性现象。每存量页的下次重爬都是一次风险敞口。
2. **剩余 20 存量的风险画像**：最近被重爬且通过的（web3/phase/1~5、chinaneighbor 10-30/31）短期相对安全；超过一个月未被重爬的（digital-tools 类、/blog/ 9-30、dao-gov 9-17、web3/report 9-05 等）每页都悬着一次重爬裁决。
3. 唯一能改变水位的是**站内权重注入**：内链模板 + 新内容（Build Log 系列已在工作树待核对）。本周的 5 连掉已经把这件事从「值得做」推到「决定站点收录存亡」的级别。

## 四、待用户决策项

1. **内链模板拍板（本周）**——权重衰减加速背景下这是第一优先级；
2. 抢救队列 **15 URL**（新增 digital-tools，排序：about → digital-tools → roadmap → workplace-sop → 其余），通道中断第 25 天；
3. **push 积压**：本地 15 个报告 commit（10-16 ~ 11-01）+ Build Log 系列内容文件，建议尽快 review 后 push——线上内容不更新，重爬裁决只会继续趋严；
4. about 内容补正文（43 轮建议，待决策）。

## 五、执行备注

1. 19 个首轮 unknown 分 3 轮重试全部澄清（eth-gas/linkedlist/partitioning 第 2 轮、okr/uniswap 第 3 轮）；每轮即时落盘 `_tmp/r44-*.tsv`。
2. 状态文件 python 重建 + 断言全过（掉出锚点、3 个既有掉出维持、unknown 清零）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-31.json](./snapshots/indexing-2026-10-31.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 44 轮 · 无代码修复，报告本地 commit 不 push*
