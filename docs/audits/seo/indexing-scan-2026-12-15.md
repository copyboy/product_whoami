# GSC 未收录页面扫描日报 — 2026-12-15（第 73 轮，跨 10 天）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-12-05 第 72 轮](./indexing-scan-2026-12-05.md)（URL 集合完全一致；12-06~12-14 未运行，跨 10 天对比）
- 服务状态：GSC API 全程正常，无配额错误

## 一、结论（TL;DR）

1. **跨 10 天收录完全持平：17/89（19.1%），零掉出、零新收录**——平台期持续（17 已连续约 33 天），Google 裁决完全静止的结论经 10 天间隔再次验证。
2. **唯一桶变动是 GSC 侧数据现象**：jmm-memory-model-deep-dive 从 crawled→discovered（GSC 后端丢弃了 06-13 的抓取记录，last_crawled 重置为 Never）——非站点内容变化，收录统计仍 17 不变。
3. **重爬信号持续恢复：constraint-based-management 12-09 获重爬并保持收录**（上次 10-18）——继 kafka 11-06、web3/report 11-18、dao-gov 12-02 后第 4 例。重爬名单仍只覆盖存量收录页，9 个掉出页无一获得机会。
4. 9 个掉出页全部未回摆：/blog/ 与 volatile 第 32 天、cloudflare-pages 第 33 天、chinaneighbor 第 31 天、roadmap 第 46 天——恢复 2/9 不变，全部需主动干预。
5. 14 个首轮 unknown 全部重试澄清（gc-algorithms 磨到第 6 轮；okr 漏重试被覆盖断言拦截后补扫澄清）；覆盖完整性断言通过（14/14）。

## 二、状态分布与 delta（89 可比 URL，vs 12-05）

| 状态 | 今日 | 基线(12-05) | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 31 | 32 | -1（jmm 迁出） |
| Discovered - currently not indexed | 41 | 40 | +1（jmm 迁入） |
| URL is unknown to Google | 0 | 0 | 持平（首轮 14 全部澄清） |

**掉出（0）**。**新收录（0）**。桶间迁移：1（jmm crawled→discovered，GSC 数据现象）。

## 三、解读

1. **平台期跨 10 天零变化**：即使 12-06~12-14 九天未扫，17 存量与 9 掉出页的收录状态都未发生任何变化——无新内容注入时 Google 裁决完全静止的最长间隔验证。
2. **重爬队列在缓慢恢复**（4 例重爬全部落在存量收录页），但掉出页仍被排除在外——恢复收录仍只能靠 GSC UI 手动请求。
3. jmm 的 last_crawled 重置提醒：crawled 桶的历史抓取记录并非永久事实，GSC 会回收陈旧记录——趋势统计应以 coverage_state 为准，last_crawled 仅作参考。
4. 41 页 discovered 桶仍零抓取——新内容（Build Log）上线后的收录通道未开。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 69 天）；
5. 本地积压 44 个报告 commit（10-16 ~ 12-15）待 push。

## 五、执行备注

1. 14 个 unknown 分 6 轮重试全部澄清（r01 清 5、r02 清 8；gc r03~r05 仍 unknown、r06 翻回；okr 首轮清单漏列被覆盖断言拦截，补扫第 2 轮澄清）——覆盖断言再次拦住真实漏网（round-61 后第 2 次）。
2. 状态文件 python 重建 + 断言全过（17 存量全量锚点、唯一 delta 逐条校验、重爬锚点确认 constraint-based 12-09 / dao-gov 12-02、unknown 清零）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-12-05.json](./snapshots/indexing-2026-12-05.json)（基线）

---
*自动化任务 automation-8d94dd62 · 第 73 轮（跨 10 天）· 无代码修复，报告本地 commit 不 push*
