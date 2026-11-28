# GSC 未收录页面扫描日报 — 2026-11-29（第 67 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-28 第 66 轮](./indexing-scan-2026-11-28.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **连续第 5 天完全持平：17/89（19.1%），四桶逐 URL 一致，连续第 5 天零掉出**——平台期持续，抽检压力保持暂缓。
2. 9 个掉出页全部未回摆：/blog/ 与 volatile 第 16 天、cloudflare-pages 第 17 天、chinaneighbor 第 15 天、roadmap 第 30 天——恢复 2/9 不变，掉出超窗页全部需主动干预。
3. **18 个首轮 unknown（近 3 天最多，同 11-26 水平）分 6 轮重试全部澄清**——pow-consensus 连续 5 次 unknown 后第 6 轮翻回 discovered（「磨轮自愈」历史第 8 次验证）；重试清单自动生成 + 覆盖完整性断言通过（18/18）。
4. 67 轮趋势：…→21→21→21→21→20→18→17→17→17→17→17→17→17→17→17→**17**（17 连续第 17 天，跨 11-21~11-24 停扫日仍成立）。抢救清单通道中断第 53 天。本轮无代码修复项。
5. 重爬信号：本轮无存量页获得新重爬（kafka 11-06、web3/report 11-18 后无新记录），平台期重爬仍暂停。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 18 全部澄清） |

**掉出（0）**。**新收录（0）**。桶间迁移（0）。

## 三、解读

1. **平台期 17 连续第 17 天**：无新内容注入时，Google 侧对该站的裁决完全静止的结论持续验证。平台期风险等级维持低位。
2. **unknown 抖动量与 API 负载相关**（近 3 天 7→7→18），但全部重试澄清——不影响趋势结论，只是本轮查询次数增加（89 首轮 + 18×多轮重试）。
3. 9 个掉出页的自愈希望随时间归零（最长已 30 天）——手动请求是这批页面恢复的唯一现实路径。
4. 40 页 discovered 桶仍零抓取——新内容（Build Log）上线后的收录通道未开。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 53 天）；
5. 本地积压 38 个报告 commit（10-16 ~ 11-29）待 push。

## 五、执行备注

1. 18 个 unknown 分 6 轮重试全部澄清（r01 清 7、r02 清 6、r03 清 4、pow-consensus r04/r05 仍 unknown、r06 翻回）；重试清单自动生成 + 覆盖完整性断言通过（18/18）。
2. 状态文件 python 重建 + 断言全过（9 既有掉出维持、17 存量全量锚点、unknown 清零、零 delta 校验）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-28.json](./snapshots/indexing-2026-11-28.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 67 轮 · 无代码修复，报告本地 commit 不 push*
