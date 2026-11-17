# GSC 未收录页面扫描日报 — 2026-11-18（第 60 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-17 第 59 轮](./indexing-scan-2026-11-17.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **连续第 5 天完全持平：17/89（19.1%），收录与 crawled 两桶逐 URL 一致，零掉出、零新收录**——零掉出连续第 5 天，平台期持续。
2. 1 个 discovered 桶 URL（modern-blog-template）连续 5 次尝试仍「URL is unknown」，记 unknown 桶待次日复检（模式同 42/49/52 轮，均次日自愈）。
3. 12 个其余首轮 unknown 经重试全部澄清；重试清单自动生成 + 覆盖完整性断言通过（13/13）。
4. 9 个掉出页全部未回摆（/blog/ 与 volatile 第 7 天、cloudflare-pages 第 8 天、chinaneighbor 第 6 天、roadmap 第 21 天）——平台期无重爬，恢复仍需主动干预。
5. 60 轮趋势：…→21→21→21→21→20→18→17→17→17→17→**17**（17 连续第 6 天）。抢救清单通道中断第 42 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 39 | 40 | -1（移入 unknown） |
| URL is unknown to Google | 1 | 0 | +1（API 异常，见上） |

**掉出（0）**。**新收录（0）**。

**持久 unknown**：projects/modern-blog-template（5 次尝试未澄清，昨日 discovered，预计次日自愈）。

## 三、解读

1. **连续第 5 天零掉出确认平台期稳定**：抽检自 11-14 起持续暂缓，17 存量在无外力下保持稳定。掉出风险等级可正式下调——但 9 个掉出页的恢复同样被平台期冻结。
2. 平台期的隐含代价持续累积：40 页 discovered 桶零抓取、9 个掉出页零重爬——**「不动」对存量是安全，对恢复是停滞**。
3. 60 轮整：自 9-18 首轮（19/329，5.8%）至今 60 天，收录水位 17/89（19.1%），快照链完整无断档。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 42 天）；
5. 本地积压 31 个报告 commit（10-16 ~ 11-18）待 push。

## 五、执行备注

1. 批次 6 首次调用 30s 超时，重试即成功；13 个 unknown 分 4 轮重试，12 澄清、1 持久 unknown。
2. 重试清单自动生成 + 覆盖完整性断言通过（13/13）；状态文件 python 重建 + 断言全过（9 既有掉出维持、17 存量全量锚点、unknown 与昨日 discovered 包含关系）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-17.json](./snapshots/indexing-2026-11-17.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 60 轮 · 无代码修复，报告本地 commit 不 push*
