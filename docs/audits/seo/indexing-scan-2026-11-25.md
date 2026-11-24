# GSC 未收录页面扫描日报 — 2026-11-25（第 63 轮，跨 5 天恢复全量扫描）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-20 第 62 轮](./indexing-scan-2026-11-20.md)（部分扫描中断轮，含 47 carry-forward；URL 集合完全一致；跨 5 天对比）
- 服务状态：GSC API 已恢复，10 URL 批次全程无超时

## 一、结论（TL;DR）

1. **跨 5 天全量恢复扫描：17/89（19.1%）完全持平，与 11-20 基线逐 URL 一致**——零掉出、零新收录、零晋升。
2. **11-20 沿用的 47 个 URL 本轮全部实测确认**：其中 16 个此前 attempted-unverified 的 URL（agile、hardhat、jvm、gc、linkedlist、microservices 等）本轮全部实测为 discovered——确认当时的「unknown」确为 API 瞬时异常，无一真实回退。
3. 9 个掉出页全部未回摆：/blog/ 与 volatile 第 12 天、cloudflare-pages 第 13 天、chinaneighbor 第 11 天、roadmap 第 26 天——恢复 2/9 不变，这批页面彻底进入「仅手动干预可恢复」状态。
4. 6 个首轮 unknown 分 2 轮重试全部澄清；重试清单自动生成 + 覆盖完整性断言通过（6/6）。
5. 63 轮趋势：…→21→21→21→21→20→18→17→（11-21~11-24 无扫描）→**17**（17 连续第 12 天，跨 5 天对比仍持平）。抢救清单通道中断第 49 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL，vs 11-20）

| 状态 | 今日 | 基线(11-20) | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **17** | 17 | 持平 |
| Crawled - currently not indexed | 32 | 32 | 持平 |
| Discovered - currently not indexed | 40 | 40 | 持平 |
| URL is unknown to Google | 0 | 0 | 持平 |

**掉出（0）**。**新收录（0）**。桶间迁移（0）。

## 三、解读

1. **11-20 部分扫描的有效性验证**：当时沿用基线的 47 个 URL 本轮全部实测，与 carry-forward 状态完全一致（含 16 个 attempted-unverified 均为 discovered）——证明中断处理 SOP（沿用基线 + 显式标注）没有污染数据。
2. **平台期跨 5 天确认稳定**：即使间隔 5 天，17 存量与 9 掉出页状态都未发生任何变化——无新内容注入时，Google 侧对该站的裁决完全静止。
3. **17 存量构成**（本轮全量确认）：web3 专栏 8 页（phase 1-5 + report + web3/ + roadmap 已掉）+ 4 技术长文 + 3 方法论 + 首页 + cache-consistency + unlocking-ai。

## 四、待用户决策项

1. **内链模板拍板**（`RelatedArticles.astro` 方案就绪）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（四连拒）；
4. 抢救队列 21 URL（通道中断第 49 天）；
5. 本地积压 34 个报告 commit（10-16 ~ 11-25）待 push。

## 五、执行备注

1. GSC API 服务已完全恢复（对比 11-20 的持续超时降级），10 URL 批次全程即时返回。
2. 6 个 unknown 分 2 轮重试全部澄清；重试清单自动生成 + 覆盖完整性断言通过（6/6）。
3. 状态文件 python 重建 + 断言全过（9 既有掉出维持、17 存量全量锚点、unknown 清零、跨 5 天零 delta 校验）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-20.json](./snapshots/indexing-2026-11-20.json)（基线）

---
*自动化任务 automation-8d94dd62 · 第 63 轮（跨 5 天恢复全量扫描）· 无代码修复，报告本地 commit 不 push*
