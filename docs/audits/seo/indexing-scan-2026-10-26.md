# GSC 未收录页面扫描日报 — 2026-10-26（第 38 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-25 第 37 轮](./indexing-scan-2026-10-25.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **完全持平：24/89（27.0%），四桶逐 URL 一致，零掉出、零新收录**——第 3 个静止日。
2. **本轮新增方法论沉淀：GSC API「URL is unknown」瞬时抖动的识别与处置**。首轮扫描 12 个 URL 返回「URL is unknown to Google」，全部位于昨日 discovered 桶；立即逐个重试，12/12 翻回「Discovered - currently not indexed」。判定为 API 瞬时抖动（历史先例：9-20 轮 17→2），快照按重试结果记录。**处置规则固化：unknown 桶非零时必须当轮重试验证后才能写快照。**
3. **再抓维持原判**：distributed-transaction（10-24）、mysql-btree（10-24）、perf-opt（10-25）、5w2h（10-25）、redis-cluster（10-25）均获重爬但裁决不变——重爬给机会、压线页接不住的模式第 3 天延续。
4. 24 存量全部稳固（volatile 持续保持收录，10-17 crawl + Breadcrumbs）。
5. 38 轮趋势：…→24→30→28→27→26→26→25→25→24→23→24→25→25→25→24→24→**24**。通道中断第 19 天。
6. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **24** | 24 | 持平 |
| Crawled - currently not indexed | 25 | 25 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 12，重试后清零） |

**掉出（0）**。**新收录（0）**。桶间迁移（0）。

## 三、执行备注

1. 本轮为**上下文压缩后重跑**：首轮 9 批结果在压缩中丢失，无法凭记忆重建，全部 89 URL 以重跑数据为准；重跑批次结果每批落盘 `_tmp/r38-0*.tsv`（含最终批 r38-09.tsv、重试批 r38-retry.tsv），后续轮次沿用「每批即扫即存」防丢。
2. 状态文件 t-\*.txt 由 python 全量重建 + 断言校验（sum=89、无越界、无重叠、锚点 URL 桶位断言），非手写。
3. 一个小插曲：modern-blog-template 首轮为 unknown，重试批漏掉它导致断言拦截，补试后翻回 discovered——断言又一次证明了价值。

## 四、下一步

1. 抢救清单（11 URL）通道中断第 19 天，恢复后 24~48h 验证；
2. 内链模板拍板仍是打破「重爬不过」僵局的根本手段；
3. 本地积压 10 个报告 commit（10-16 ~ 10-26），强烈建议 review 后 push。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-25.json](./snapshots/indexing-2026-10-25.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 38 轮 · 无代码修复，报告本地 commit 不 push*
