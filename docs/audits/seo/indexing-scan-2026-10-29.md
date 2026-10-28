# GSC 未收录页面扫描日报 — 2026-10-29（第 41 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-28 第 40 轮](./indexing-scan-2026-10-28.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **23/89（25.8%），四桶数量与昨日完全一致，零掉出、零新收录**——roadmap 掉出后的第一个整天没有进一步恶化。
2. **`/web3/roadmap/` 掉出第 2 天未恢复**：coverage 维持 Crawled - currently not indexed，last_crawled 仍停在 2026-09-25（索引侧裁决未回摆，也没有新抓取）。已在抢救队列首位。
3. **unknown 槽位轮换，进一步确认「单 URL 持久 API 异常」模式**：昨日连续 3 次 unknown 的 pyramid 今日自愈翻回 discovered；pow-consensus 接棒，首轮 + 2 次重试共 3 次 unknown。两天合计两个案例，模式固化：**某 URL 当天 API 侧持续 unknown、次日自愈、当轮忠实记 unknown 即可**。
4. 23 存量全部稳固：web3/phase/4（10-18 重爬）、phase/5（10-17）、phase/1（10-27）、chinaneighbor（10-17）重爬均保持收录；volatile 持续持有。
5. 41 轮趋势：…→24→24→24→（中断）→23→**23**。抢救清单通道中断第 22 天。
6. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **23** | 23 | 持平 |
| Crawled - currently not indexed | 26 | 26 | 持平 |
| Discovered - currently not indexed | 39 | 39 | 持平 |
| URL is unknown to Google | 1 | 1 | 槽位轮换（pyramid→pow） |

**掉出（0）**。**新收录（0）**。桶间迁移仅 unknown 槽位轮换：pyramid unknown→discovered，pow discovered→unknown。

## 三、解读

1. **roadmap 掉出第 2 天未回摆**符合「索引侧重评」型掉出的特征——不是抖动（抖动通常当天/次日回摆，如 pyramid），而是裁决已落定。恢复路径大概率只剩：① 手动请求（通道恢复后首位）；② 站内权重提升后随重爬自然回摆。建议在下一次内容更新时给 roadmap 加内链锚点（如 Build Log 文章链接到 roadmap）。
2. **5w2h 重爬机会暂停**：last_crawled 停在 10-26（连续 3 天重爬后暂无新机会），观察是否进入冷却期。
3. 系统整体处于「低水位均衡」：23 存量稳定、26 crawled 桶无新增重爬拒绝、40 discovered 桶静止。打破均衡的变量仍是内链模板和新内容，均在等拍板。

## 四、待用户决策项

1. **roadmap 抢救**（12 URL 清单首位，通道中断第 22 天）；
2. **内链模板**拍板——roadmap 掉出后其必要性进一步上升；
3. 本地积压 12 个报告 commit（10-16 ~ 10-29），建议 review 后 push。

## 五、执行备注

1. 首轮 15 个 unknown + 1 个 HTTP 500（deploy-to-testnet，重试即恢复），重试 16/16 中 15 个澄清，仅 pow 持久 unknown（3 次）。
2. 每批即扫即存 `_tmp/r41-*.tsv`（含 2 个重试批）；状态文件 python 重建 + 断言全过（含 roadmap 维持 crawled、pyramid 翻回 discovered 两个锚点断言）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-28.json](./snapshots/indexing-2026-10-28.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 41 轮 · 无代码修复，报告本地 commit 不 push*
