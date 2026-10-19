# GSC 未收录页面扫描日报 — 2026-10-20（第 32 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-19 第 31 轮](./indexing-scan-2026-10-19.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **25/89（28.1%），净 +1**：volatile-memory-visibility **第三次循环翻案回归**（10-17 重爬转正，带 Breadcrumbs 富结果）——它此前 10-12 掉出、10-13 回归、10-16 再掉，本次是第三次进出，每次回归都带着富结果。
2. 零掉出：其余 24 个存量（含昨日转正的 cache-consistency、mysql-query-opt）全部稳固。
3. rabbitmq、eff-meeting 仍在 crawled 桶等待重爬。
4. 32 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→24→**25**。通道中断第 13 天。
5. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **25** | 24 | **+1** |
| Crawled - currently not indexed | 24 | 25 | −1 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

**新收录（1）**：volatile-memory-visibility（三次循环，本次带富结果）。**掉出（0）**。

## 三、解读

1. **volatile 的三进两出记录是目前最有价值的样本**：每次 Google 重爬它，结论都在翻转——这正是「压线页」的定义。但注意本次回归带 Breadcrumbs 富结果，且站点整体质量分在回升（近 5 天 +2、0、+1 无净失血），这次留存概率高于前两次。
2. **连续 4 天无净失血**（10-16 起：−1、0、+1、+1）——对比通道中断初期的 −1/天，Google 的重爬转正已经完全对冲了自然失血。
3. 手动请求仍是加速器：rabbitmq、eff-meeting 以及 8 个更早的掉出页都在等。

## 四、下一步

1. 观察 volatile 本次留存（若能撑过 48h 复检，说明站点权重回升正在起效）；
2. 9 个 URL 手动请求加速（通道中断第 13 天）；
3. 内链模板拍板（等点头）；
4. 本地积压 3 个报告 commit（10-18 ~ 10-20）。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-19.json](./snapshots/indexing-2026-10-19.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 32 轮 · 无代码修复，报告本地 commit 不 push*
