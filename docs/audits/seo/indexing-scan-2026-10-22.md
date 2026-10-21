# GSC 未收录页面扫描日报 — 2026-10-22（第 34 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-21 第 33 轮](./indexing-scan-2026-10-21.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **完全持平：25/89（28.1%），四桶与昨日一致，零掉出、零新收录**。
2. **存量稳固性持续验证**：volatile 连续第 3 天保持收录（三次循环后首次站住，复检未再触发）；team-perf 10-20 重爬版本也稳。25 个存量经受住了本周全部复检。
3. redis-cache/swot 等近期重爬仍拒——crawled 桶的裁决窗口在轮转，但节奏放缓（昨日无新增重爬）。
4. 34 轮趋势：19×3→17×3→16×5→（中断）→17×3→（中断）→17×3→24→30→28→27→26→26→25→25→24→23→24→25→**25**。通道中断第 15 天。
5. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **25** | 25 | 持平 |
| Crawled - currently not indexed | 24 | 24 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（已清零） |

## 三、解读

1. **第 4 个静止日**：与 10 月中旬通道中断期不同——当时的失血是「重评剃刀」在切旧页；现在剃刀已停（近 3 天零掉出），系统进入均衡态。25 个已收录页 = Google 当前认可的全部。
2. **均衡态下的增长公式不变**：手动请求（加速器，中断第 15 天）+ 内链模板（根本解，等点头）+ 新内容（活跃度信号）。
3. 9 个 URL 抢救清单不变（10-17 日报），rabbitmq、eff-meeting 两个 fresh 掉出页优先。

## 四、下一步

1. 抢救清单提交后 24~48h 验证；
2. 内链模板拍板；
3. 本地积压 5 个报告 commit（10-18 ~ 10-22），建议 review 后 push。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-21.json](./snapshots/indexing-2026-10-21.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 34 轮 · 无代码修复，报告本地 commit 不 push*
