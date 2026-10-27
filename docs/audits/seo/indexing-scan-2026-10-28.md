# GSC 未收录页面扫描日报 — 2026-10-28（第 40 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-26 第 38 轮](./indexing-scan-2026-10-26.md)（10-27 第 39 轮因 GSC 工具未挂载中断，跨 2 天对比；URL 集合完全一致）

## 一、结论（TL;DR）

1. **23/89（25.8%），净 -1：`/web3/roadmap/` 掉出索引**——自 10-24（5w2h）以来首个掉出页，打破连续 4 天持平。该页是 Web3 专栏枢纽页，此前收录保持了一个多月（9-25 crawl 起），coverage 现为 Crawled - currently not indexed，**last_crawled 仍显示 2026-09-25**——即 Google 未重爬就推翻了原索引裁决（索引侧重评），不是页面内容或技术状态变化（期间无部署）。
2. **pyramid-principle-communication 连续 3 次「URL is unknown to Google」**（首轮 + 2 次重试），昨日 firmly 在 discovered 桶，周边 URL 重试即翻回。判 API 侧对该 URL 的持久异常，按规则忠实记 unknown 桶，明日复检。
3. 24 存量中其余 23 页全部稳固：volatile（10-17 crawl + Breadcrumbs）、web3/phase/1 于 10-27 重爬并保持收录。
4. 40 轮趋势：…→24→24→24→（中断）→**23**。抢救清单通道中断第 21 天。
5. 本轮无代码修复项（无技术性掉因）。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 基线(10-26) | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **23** | 24 | **-1（web3/roadmap）** |
| Crawled - currently not indexed | 26 | 25 | +1（roadmap 移入） |
| Discovered - currently not indexed | 39 | 40 | -1（pyramid 移入 unknown） |
| URL is unknown to Google | 1 | 0 | +1（pyramid，3 次重试后仍 unknown） |

**掉出（1）**：`/web3/roadmap/`。**新收录（0）**。

## 三、解读与建议

1. **roadmap 掉出是「索引侧重评」型掉出**：没有新 crawl（last_crawled 停在 9-25）却被撤出索引，说明 Google 在复检索引存量时对该页失去了信心——与压线页「重爬不过」同源（站内权重不足），只是表现为存量翻船而非增量拒绝。代码侧无可修项（页面无技术问题、无部署变更）。
2. **抢救队列更新为 12 URL**（原 11 + roadmap）。手动请求通道恢复后 roadmap 应排最前——枢纽页掉出的连锁风险最大（它是 web3 专栏所有概念页的父级入口）。
3. **5w2h 第 3 次重爬仍拒**（10-24、10-25、10-26 连续三天获得重爬机会），「重爬给机会、压线页接不住」的结论进一步固化——打破僵局只剩内链模板和新内容两条路，都在等拍板。

## 四、待用户决策项

1. **roadmap 抢救**：通道恢复后在 GSC UI 请求编入索引（12 URL 清单首位）；
2. **内链模板**（`RelatedArticles.astro` 方案已在 10-17 前后给出）：唯一能系统性提升站内权重的手段；
3. 本地积压 11 个报告 commit（10-16 ~ 10-28），建议 review 后 push。

## 五、执行备注

1. 第 39 轮（昨日）因 GSC MCP 工具未挂载中断，本轮恢复；每批结果即扫即存 `_tmp/r40-*.tsv`（含 2 个重试批）。
2. 首轮 12 个 unknown + 1 个 SSL 瞬时错误，重试 13/13 中 12 个澄清，仅 pyramid 持久 unknown（3 次）。
3. 状态文件 python 重建 + 断言全过（sum=89、无越界、无重叠、roadmap/pyramid 锚点断言）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-26.json](./snapshots/indexing-2026-10-26.json)（基线，10-27 中断轮已补归档）

---
*自动化任务 automation-8d94dd62 · 第 40 轮 · 无代码修复，报告本地 commit 不 push*
