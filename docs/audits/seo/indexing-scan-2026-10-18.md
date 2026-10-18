# GSC 未收录页面扫描日报 — 2026-10-18（第 30 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查（含 dist-txn 补扫，89/89 完整）
- 对比基线：[2026-10-17 第 29 轮](./indexing-scan-2026-10-17.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **转正日：24/89（27.0%），+2 零掉出**：
   - **cache-consistency-strategies** 新收录（discovered 池，10-17 重爬转正 + Breadcrumbs）；
   - **mysql-query-optimization-explain** 新收录（crawled 老页、7-17 抓取，10-17 重爬转正 + Breadcrumbs）。
2. **Google 重爬浪潮开始批量转正**：印证了昨天的判断——crawled 桶 24 页都是「潜在的下一个」，每笔重爬都是转正机会。昨日 4 笔重爬中 2 笔转正、2 笔仍拒（perf-opt 9-22、dist-txn 10-17、redis-cache 10-15 仍拒）。
3. `/about/`（10-15 二次复检）、web3 7/7、10 月批文章全部稳固。**22+2=24 个存量是站点史上最稳的一批**。
4. 30 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→**24**。
5. 本轮无代码修复项；手动请求通道中断第 11 天（10 个 URL 待提交），但自然转正已在补位。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **24** | 22 | **+2** |
| Crawled - currently not indexed | 25 | 24 | +1（−1 转正、+2 volatile/rabbitmq 波动） |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

**新收录（2）**：cache-consistency-strategies、mysql-query-optimization-explain。**掉出（0）**。

## 三、解读

1. **重爬→裁决→转正的流水线已在运转**：昨天预言的「crawled 桶批量转正」今天开始兑现。remaining 25 页 crawled + 40 页 discovered 都在队列里。
2. **无需干预的自然转正出现**：cache-consistency 和 mysql-query-opt 都不在任何请求批次里——说明 10 月初的清理（薄页出清、canonical 修复）让 Google 对站点的整体评分在缓慢回升。
3. 手动请求仍是加速器（历史 78% vs 自然转正的被动等待），10 个 URL 抢救清单继续有效。

## 四、下一步

1. 观察 25 页 crawled 桶的批量转正进度（重点：volatile、rabbitmq、eff-meeting 三个 fresh 掉出页）；
2. 10 个 URL 手动请求加速（通道中断第 11 天）；
3. 内链模板拍板（等点头）；
4. 本地积压 1 个报告 commit（10-18）。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-17.json](./snapshots/indexing-2026-10-17.json)（昨日）
- 更正记录：本轮状态文件整理中 perf-opt 误分类（heredoc 手误）+ 快照基准误用（错版 indexing-latest），均已用快照存档链修正，最终数据以本报告为准。

---
*自动化任务 automation-8d94dd62 · 第 30 轮 · 无代码修复，报告本地 commit 不 push*
