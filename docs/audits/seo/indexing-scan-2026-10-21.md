# GSC 未收录页面扫描日报 — 2026-10-21（第 33 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-20 第 32 轮](./indexing-scan-2026-10-20.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **25/89（28.1%）持稳，零掉出、零新收录**——四桶与昨日一致。
2. **里程碑：volatile 首次挺过 48h 复检**——10-17 抓取版本以 PASS 保持收录、Breadcrumbs 富结果还在。三次进出循环后首次站住，验证了站点权重回升正在起效（对比：前两次回归分别 1 天、3 天即被剃）。
3. team-performance 10-20 重爬保持收录（又一次重爬通过）；rabbitmq 10-18 重爬仍拒。
4. 33 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→24→25→**25**。通道中断第 14 天。
5. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **25** | 25 | 持平 |
| Crawled - currently not indexed | 24 | 24 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

## 三、解读

1. **「转正 → 留存」的完整闭环首次走通**：cloudflare（自行转正+留存）、cache-consistency/mysql-query-opt（重爬转正+留存）、volatile（三次循环后留存）。质量分回升的复利效应从「进得来」延伸到了「留得住」。
2. **重爬仍在持续**：今天观察到 team-perf（通过）。crawled 桶剩余 24 页里，近期被重爬仍拒的（redis-cache、synchronized、swot、mvcc、txn-iso）下一笔重爬仍是机会。
3. 手动请求加速器继续缺位（通道中断第 14 天，10 个 URL 清单在 10-17 日报），但自然转正已在补位。

## 四、下一步

1. 观察 crawled 桶 24 页的重爬转正进度；
2. 内链模板拍板（等点头——留存率上来后，它的边际价值是把 40 页 discovered 池也拉进循环）；
3. 本地积压 4 个报告 commit（10-18 ~ 10-21），建议 review 后 push。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-20.json](./snapshots/indexing-2026-10-20.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 33 轮 · 无代码修复，报告本地 commit 不 push*
