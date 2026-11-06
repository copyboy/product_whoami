# GSC 未收录页面扫描日报 — 2026-11-07（第 49 轮，跨 2 天对比）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-11-05 第 48 轮](./indexing-scan-2026-11-05.md)（11-06 无扫描轮，跨 2 天对比；URL 集合完全一致）

## 一、结论（TL;DR）

1. **净零但结构互换，且出现里程碑信号**：
   - **首个掉出页恢复：`/web3/phase/4/` 回摆收录**（11-05 索引侧掉出，last_crawled 仍 10-30）——**掉出-回摆闭环首次走通**，证明索引侧重评是双向的，被撤的页有机会不靠重爬直接恢复。
   - 同期 `web3/phase/3` 掉出（last_crawled 仍 11-02，同型）——phase 系列内部轮换：掉 1 恢复 1。
2. **team-perf 三连拒**（11-03、11-06 两次重爬后仍拒，掉出基本落定）；threadpool 11-06 获重爬维持 crawled；kafka 11-06 重爬保持收录。5 个早期掉出页（about/workplace-sop/digital-tools/roadmap/team-perf）仍 0 回摆；6 个掉出页累计恢复 1/6。
3. **今日 GSC API 抖动异常高**：首轮 24 unknown + 1 HTTP 500，6 轮重试后仍有 8 个持久 unknown（全部昨日 discovered 桶 + Never crawled，判 API 分片异常，预计次日自愈）。
4. 49 轮趋势：…→24→23→21→20→19→19→19→20→**20**。抢救清单通道中断第 31 天。本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL，vs 11-05）

| 状态 | 今日 | 基线(11-05) | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **20** | 20 | 持平（phase/4 恢复、phase/3 掉出互换） |
| Crawled - currently not indexed | 29 | 29 | 持平 |
| Discovered - currently not indexed | 32 | 40 | -8（移入 unknown） |
| URL is unknown to Google | 8 | 0 | +8（API 分片异常，见下） |

**掉出（1）**：web3/phase/3。**新收录（1）**：web3/phase/4（恢复）。
**8 个持久 unknown**（每 URL 重试 2~4 次未澄清，均为昨日 discovered、Never crawled）：dao-case-studies、evolution-heartbeat-system、gc-algorithms-tuning-practice、hardhat-local-env、linkedlist-source-analysis、mysql-performance-monitoring、pow-consensus、pyramid-principle-communication。

## 三、解读

1. **掉出-回摆闭环的意义**：phase/4 的恢复说明「索引侧重评撤掉的页」不需要新抓取、不需要手动请求也能回摆——权重水位在阈值附近波动的页会自然震荡。这对 5 个长期掉出页是坏消息中的好消息：roadmap 等掉了近 10 天未回摆，说明它们离阈值更远；而 phase/4 一天就回来，说明它只是贴线。**恢复概率与掉出时长负相关**——掉出后越早干预（手动请求/加内链）回摆概率越高。
2. **phase 系列轮换**（phase/3 掉、phase/4 回）：5 个 phase 页共享相近的质量水位，在阈值附近各自震荡。这符合「逐页随机裁决」模型——同批页面不同命运。
3. 8 个 unknown 明日验证点照旧：大面积翻回 discovered 则闭环。

## 四、待用户决策项

1. **内链模板拍板**（方案就绪数周）；
2. **Build Log 内容 push**（13 项目盘点文 + 5 项目页在工作树）；
3. **about 补正文**（三连拒）；
4. 抢救队列 17 URL（通道中断第 31 天）；
5. 本地积压 20 个报告 commit（10-16 ~ 11-07）待 push。

## 五、执行备注

1. 首轮 24 unknown + 1 HTTP 500（arraylist，重试即恢复为 crawled），6 轮重试后 8 个持久 unknown。
2. **流程教训**：本轮重试漏排 9 个 URL（b6/b7/b8 批次的 unknown），被数量断言拦下后补试——重试清单应从 TSV 文件自动 grep 生成而非手工圈选。
3. 状态文件 python 重建 + 断言全过（phase/4 恢复锚点、phase/3 掉出锚点、5 既有掉出维持、双晋升页维持、8 unknown 与昨日 discovered 桶包含关系）。

## 六、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-11-05.json](./snapshots/indexing-2026-11-05.json)（基线）

---
*自动化任务 automation-8d94dd62 · 第 49 轮 · 无代码修复，报告本地 commit 不 push*
