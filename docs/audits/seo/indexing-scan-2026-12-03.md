# GSC 未收录页面扫描日报 — 2026-12-03（第 71 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-12-02 第 70 轮](./indexing-scan-2026-12-02.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **连续第 9 天完全持平：17/89（19.1%），四桶逐 URL 一致，连续第 9 天零掉出**——平台期持续，抽检压力保持暂缓。
2. **关键信号：dao-governance-voting 12-02 获重爬（上次 09-17）并保持收录**——平台期内重爬零星恢复的又一例，但重爬名单仍只覆盖存量收录页，9 个掉出页无一获得机会。
3. 9 个掉出页全部未回摆：/blog/ 与 volatile 第 20 天、cloudflare-pages 第 21 天、chinaneighbor 第 19 天、roadmap 第 34 天——恢复 2/9 不变，掉出超窗页全部需主动干预。
4. 12 个首轮 unknown 分 4 轮重试全部澄清（jvm、utxo 磨到第 4 轮）；重试清单自动生成 + 覆盖完整性断言通过（12/12）。批次 5 首调超时 1 次，重试成功。
5. 71 轮趋势：…→21→21→21→21→20→18→17→17→17→17→17→17→17→17→17→17→17→17→17→**17**（17 连续第 21 天，跨 11-21~11-24 停扫日仍成立）。抢救清单通道中断第 57 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平（首轮 12 全部澄清） |

**掉出（0）**。**新收录（0）**。桶间迁移（0）。

## 三、解读

1. **重爬信号更新**：dao-governance-voting（09-17 → 12-02）加入重爬名单——此前 kafka 11-06、web3/report 11-18 也是存量收录页。平台期内重爬队列缓慢恢复，但**掉出页（roadmap、cloudflare-pages 等）始终不在队列中**——它们要恢复收录仍只能靠 GSC UI 手动请求。
2. 平台期 17 连续第 21 天：无新内容注入时，Google 侧对该站的裁决完全静止的结论持续验证。
3. 40 页 discovered 桶仍零抓取——新内容（Build Log）上线后的收录通道未开。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 57 天）；
5. 本地积压 42 个报告 commit（10-16 ~ 12-03）待 push。

## 五、执行备注

1. 12 个 unknown 分 4 轮重试全部澄清（r01 清 8、r02 清 3、r04 清 2）；重试清单自动生成 + 覆盖完整性断言通过（12/12）。
2. 批次 5 首调 30s 超时 1 次，同批重试即时成功——瞬时抖动，未构成中断。
3. 状态文件 python 重建 + 断言全过（9 既有掉出维持、17 存量全量锚点、unknown 清零、零 delta 校验、dao-gov 重爬锚点确认）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-12-02.json](./snapshots/indexing-2026-12-02.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 71 轮 · 无代码修复，报告本地 commit 不 push*
