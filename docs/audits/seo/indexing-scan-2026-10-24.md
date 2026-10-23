# GSC 未收录页面扫描日报 — 2026-10-24（第 36 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查（含 dist-txn 补扫，89/89 完整）
- 对比基线：[2026-10-23 第 35 轮](./indexing-scan-2026-10-23.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **24/89（27.0%），净 −1**：problem-solving-5w2h 掉出（10-06 抓取被复检刷掉）。**10-07 批请求的 6 篇文章留存率最终定格：3/6**（team-perf、volatile、workplace-sop 留存；mysql-btree、rabbitmq、5w2h 被剃）。
2. 通道中断第 17 天，五天累计净 −6（30→24）。
3. 36 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→24→25→25→25→**24**。
4. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **24** | 25 | −1 |
| Crawled - currently not indexed | 25 | 24 | +1 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

**掉出（1）**：problem-solving-5w2h（待抢救请求）。**新收录（0）**。

## 三、数据说明（快照链修复）

Round 35（10-23）的快照因脚本漏写盘从未落盘，导致本轮初版 delta 误用了 10-22 基线。已用 round 35 的零差异扫描观察精确重建 10-23 快照（补档至 snapshots/），今日 delta 已改为对 10-23 正确基线计算。快照存档链恢复完整（10-16 ~ 10-24 连续）。

## 四、下一步

1. **抢救清单更新为 11 个 URL**（新增 5w2h 置顶）：5w2h、effective-meeting、volatile（二次掉出）、rabbitmq、perf-opt、mysql-btree、elasticsearch、redis-persistence、service-mesh、threadlocal、/projects/ —— 通道中断第 17 天，全部等用户手动提交；
2. **内链模板拍板**——5w2h 的掉出（曾带富结果的优质文）再次证明压线页需要站内权重兜底；
3. 本地积压 8 个报告 commit（10-16 ~ 10-24），强烈建议 review 后 push。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-23.json](./snapshots/indexing-2026-10-23.json)（补档）· 当前快照链已连续无缺口

---
*自动化任务 automation-8d94dd62 · 第 36 轮 · 无代码修复，报告本地 commit 不 push*
