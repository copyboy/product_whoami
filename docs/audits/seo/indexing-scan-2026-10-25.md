# GSC 未收录页面扫描日报 — 2026-10-25（第 37 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-24 第 36 轮](./indexing-scan-2026-10-24.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **完全持平：24/89（27.0%），四桶与昨日一致，零掉出、零新收录**——第 2 个静止日。
2. **Google 重爬持续但裁决全部维持原判**：mysql-btree（10-24 重爬仍拒）、redis-cluster（10-24 重爬仍拒）、rabbitmq（10-23 重爬仍拒）、5w2h（10-24 重爬仍拒）。重爬在给机会，但压线页连续两次重爬不过，说明单纯等待已不够。
3. 24 存量全部稳固（volatile 连续 4 天保持收录）。
4. 37 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→24→25→25→25→24→**24**。通道中断第 18 天。
5. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **24** | 24 | 持平 |
| Crawled - currently not indexed | 25 | 25 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

**掉出（0）**。**新收录（0）**。

## 三、解读

1. **「两次重爬不过」是新信号**：mysql-btree、rabbitmq 此前都是「请求→收录→复检淘汰」，如今重爬给机会仍不过——单纯的内容质量在当前站内权重下已到天花板。
2. **重爬在持续给机会**：本周 mysql-btree ×2、redis-cluster、rabbitmq、5w2h 都获得了重爬，说明 Google 并没有放弃这些页面，只是每次裁决都维持原判。
3. **打破僵局的两条路**（按见效速度）：① 手动请求（11 个 URL 清单在 10-24 日报，通道中断第 18 天）；② 内链模板（等点头数周——但这是唯一能改变「裁决维持原判」的根本手段）。

## 四、下一步

1. 抢救清单提交后 24~48h 验证；
2. 内链模板拍板；
3. 本地积压 9 个报告 commit（10-16 ~ 10-25），强烈建议 review 后 push。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-24.json](./snapshots/indexing-2026-10-24.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 37 轮 · 无代码修复，报告本地 commit 不 push*
