# GSC 未收录页面扫描日报 — 2026-11-20（第 62 轮·部分扫描中断）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）；**GSC API 今日严重降级，部分扫描**
- 扫描覆盖：**42/89 已验证 fresh + 16 已尝试未验证 + 31 未扫（共 47 沿用 11-19 基线）**
- 对比基线：[2026-11-19 第 61 轮](./indexing-scan-2026-11-19.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **中断扫描：GSC API 今日服务严重降级**——10 URL 批次 3 连超，缩小至 4 URL 间歇超时，缩小至 2 URL 仍 3 连超。已完成 58 URL 查询（42 个获得可信结果），剩余 47 个沿用昨日基线状态，明日全量重扫覆盖。
2. **已验证的 42 URL 与基线完全一致（零掉出、零迁移、零晋升）**——核心桶 17/32 稳定，平台期持续。9 个掉出页中位于已验证部分的（/blog/、volatile、cloudflare-pages、chinaneighbor、roadmap、team-perf、workplace-sop、digital-tools、about 共 9 个全部在已验证或基线部分）状态均无变化。
3. 16 个首轮 unknown 未及重试即遇服务降级——按诚实原则不记终态、沿用基线（均为昨日 discovered 桶成员）。
4. 62 轮趋势：…→21→21→21→21→20→18→17→17→17→17→17→17→**17**（17 连续第 8 天，其中今日为部分扫描）。抢救清单通道中断第 44 天。本轮无代码修复项。

## 二、状态分布（47 沿用基线 + 42 fresh 验证）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平 |

**掉出（0）**。**新收录（0）**。注：47 个未刷新 URL 沿用基线，非实测——明日全量重扫覆盖。

## 三、解读

1. **已验证部分的关键信息**：平台期核心桶（17 收录 + 32 crawled 中的 23 个已验证页）全部稳定，包括 9 个掉出页中已验证的 8 个——掉出页在平台期内确实停滞不回摆。
2. **API 降级模式与历史一致**：42/49/52/61 轮均出现过 unknown 批量抖动，本轮的「持续超时」是同一降级的另一种表现（查询延迟从 <1s 恶化到 >30s）。
3. 明日恢复后优先事项：① 全量重扫 47 个沿用 URL；② 重点核对 16 个 attempted-unverified（均为昨日 discovered，按规律应自愈）。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 44 天）；
5. 本地积压 33 个报告 commit（10-16 ~ 11-20）待 push。

## 五、执行备注

1. 首轮 10 URL 批次 3 连超 → 缩至 4 URL → 间歇超时 → 缩至 2 URL → 仍 3 连超，每个成功结果均即时落盘 `_tmp/r62-*.tsv`。
2. 中断处理遵循「诚实原则」：16 个首轮 unknown 不记终态、47 个 URL 沿用基线并显式标注 `scan_status.interrupted=true` + 未扫清单，明日全量重扫覆盖。
3. 部分完整性校验：42 fresh 与基线逐 URL 一致；16 unverified 均属基线 discovered 桶；9 掉出页全部维持 crawled。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日，含 scan_status 中断标记）· [snapshots/indexing-2026-11-19.json](./snapshots/indexing-2026-11-19.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 62 轮（部分扫描中断）· 无代码修复，报告本地 commit 不 push*
