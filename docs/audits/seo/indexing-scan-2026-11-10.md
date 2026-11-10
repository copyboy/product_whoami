# GSC 未收录页面扫描日报 — 2026-11-10（第 52 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-09 第 51 轮](./indexing-scan-2026-11-09.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **核心桶持平：21/89（23.6%），收录与 crawled 两桶逐 URL 一致，零掉出、零新收录**——低位企稳第 4 天。趋势线：…→19→19→19→20→20→21→21→**21**。
2. **3 个 discovered 桶 URL 因 API 异常记 unknown**（uniswap-amm、concurrenthashmap、defi-lending，每 URL 连续 4 次尝试仍「URL is unknown」，均为昨日 discovered + Never crawled）——模式同 42 轮的 8 个，预计次日自愈，明早复检验证。
3. 恢复页（phase/3、phase/4）与晋升页（effective-meeting、threadlocal）保持收录满 2 天；5 个早期掉出页（about/workplace-sop/digital-tools/roadmap/team-perf）仍 0 回摆，about 四连拒后暂无新重爬。
4. 14 个首轮 unknown 经自动生成清单 + 覆盖完整性断言（14/14 覆盖）处理，11 个澄清、3 个持久 unknown。
5. 抢救清单通道中断第 34 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **21** | 21 | 持平 |
| Crawled - currently not indexed | 28 | 28 | 持平 |
| Discovered - currently not indexed | 37 | 40 | -3（移入 unknown） |
| URL is unknown to Google | 3 | 0 | +3（API 异常，见上） |

**掉出（0）**。**新收录（0）**。

**3 个持久 unknown**：uniswap-amm-explained、concurrenthashmap-concurrent-mechanism、defi-lending-protocols。

## 三、解读

1. **零变化日 + 核心 URL 全部维持**：自愈机制（贴线页震荡）与存量防线（19 基础 + 双晋升 + 双恢复）都在正常工作。当前格局是「权重水位低位平衡」——没有外部注入（内链/新内容）时，21 就是均衡点。
2. 明日验证点照旧：3 个 unknown 是否翻回 discovered。
3. 各待办事项已连续多轮不变——数据侧无新变量，执行侧是唯一杠杆。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 17 URL（通道中断第 34 天）；
5. 本地积压 23 个报告 commit（10-16 ~ 11-10）待 push。

## 五、执行备注

1. 14 个 unknown 分 4 轮重试，11 澄清、3 持久 unknown；重试清单自动生成 + 覆盖完整性断言通过（14/14）。
2. 状态文件 python 重建 + 断言全过（5 既有掉出维持、双恢复页 + 双晋升页维持、3 unknown 与昨日 discovered 桶包含关系）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-09.json](./snapshots/indexing-2026-11-09.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 52 轮 · 无代码修复，报告本地 commit 不 push*
