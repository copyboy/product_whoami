# GSC 未收录页面扫描日报 — 2026-12-05（第 72 轮，跨 2 天）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-12-03 第 71 轮](./indexing-scan-2026-12-03.md)（URL 集合完全一致；12-04 未运行，跨 2 天对比）
- 服务状态：GSC API 全程正常，无超时无配额错误

## 一、结论（TL;DR）

1. **跨 2 天完全持平：17/89（19.1%），四桶逐 URL 一致，零掉出**——平台期持续（17 连续第 23 天，跨 12-04 停扫日仍成立），抽检压力保持暂缓。
2. 9 个掉出页全部未回摆：/blog/ 与 volatile 第 22 天、cloudflare-pages 第 23 天、chinaneighbor 第 21 天、roadmap 第 36 天——恢复 2/9 不变，掉出超窗页全部需主动干预。
3. **dao-governance-voting 12-02 重爬后保持收录**（跨 2 天复验）——重爬名单仍只覆盖存量收录页。
4. 9 个首轮 unknown 分 2 轮重试全部澄清（concurrenthashmap 连续 2 天首轮 unknown）；重试清单自动生成 + 覆盖完整性断言通过（9/9）。
5. 72 轮趋势：…→21→21→21→21→20→18→17→17→17→17→17→17→17→17→17→17→17→17→17→17→17→**17**（17 连续第 23 天）。抢救清单通道中断第 59 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL，vs 12-03）

| 状态 | 今日 | 基线(12-03) | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 9 全部澄清） |

**掉出（0）**。**新收录（0）**。桶间迁移（0）。

## 三、解读

1. **平台期跨 2 天确认稳定**：即使 12-04 停扫一天，17 存量与 9 掉出页状态都未发生任何变化——无新内容注入时，Google 侧对该站的裁决完全静止。
2. dao-governance-voting 重爬保持（12-02 → 本轮复验）确认该页收录稳固；重爬队列仍只服务存量收录页，掉出页不在名单。
3. 40 页 discovered 桶仍零抓取——新内容（Build Log）上线后的收录通道未开。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 59 天）；
5. 本地积压 43 个报告 commit（10-16 ~ 12-05）待 push。

## 五、执行备注

1. 9 个 unknown 分 2 轮重试全部澄清（r01 清 6、r02 清 3）；重试清单自动生成 + 覆盖完整性断言通过（9/9）。
2. 状态文件 python 重建 + 断言全过（9 既有掉出维持、17 存量全量锚点、unknown 清零、跨 2 天零 delta 校验、dao-gov 重爬保持锚点确认）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-12-03.json](./snapshots/indexing-2026-12-03.json)（基线）

---
*自动化任务 automation-8d94dd62 · 第 72 轮（跨 2 天）· 无代码修复，报告本地 commit 不 push*
