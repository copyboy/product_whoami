# GSC 未收录页面扫描日报 — 2026-10-31（第 43 轮）

- 属性：`sc-domain:i.zhangqingdong.cn`
- 数据源：线上 `sitemap-0.xml`（89 URL）全量 URL Inspection 检查
- 对比基线：[2026-10-30 第 42 轮](./indexing-scan-2026-10-30.md)（URL 集合完全一致）

## 一、结论（TL;DR）

1. **净 -2：21/89（23.6%），新增两个掉出页，且都是站级关键页**：
   - **`/about/` 掉出（重爬拒绝型）**：10-30 被重爬后拒绝。注意时间线——10-15 crawl 的旧版被收录；10-17 前后部署的**实名重写版**昨天才被首次抓取，**新版首抓即被拒**。about 是实名 E-E-A-T 战略的锚点页，抢救优先级升至首位，需排查新版内容质量信号（见第三节建议）。
   - **`/blog/workplace-sop-overview/` 掉出（索引侧重评型）**：coverage 变 crawled-not-indexed，last_crawled 仍停在 10-08（未重爬就撤索引裁决），与 roadmap 同款。
2. **昨日 8 个 API 异常 unknown 全部自愈翻回 discovered，unknown 桶清零**——「持久 unknown 次日自愈」规律在 8 URL 规模上验证成功，42 轮的「API 分片异常」判定闭环。
3. roadmap 掉出第 4 天未变（last_crawled 仍 9-25）。
4. 重爬信号：5w2h（第 4 次）、rabbitmq（第 2 次）10-30 再获重爬仍被拒；web3/phase/5（10-30）重爬保持收录。
5. 43 轮趋势：…→24→24→（中断）→23→23→23→**21**。抢救清单通道中断第 24 天。
6. 本轮无代码修复项。

## 二、状态分布与 delta（89 可比 URL）

| 状态 | 今日 | 昨日 | 变化 |
|------|-----:|-----:|------|
| Submitted and indexed | **21** | 23 | **-2（about、workplace-sop）** |
| Crawled - currently not indexed | 28 | 26 | +2（两页移入） |
| Discovered - currently not indexed | 40 | 32 | +8（API 异常自愈回摆） |
| URL is unknown to Google | 0 | 8 | -8（全部澄清） |

**掉出（2）**：`/about/`、`/blog/workplace-sop-overview/`。**新收录（0）**。

## 三、解读与建议（待用户决策）

1. **about 新版首抓被拒是本周最重要的信号**。建议方向（供决策，不动手）：
   - 对照 GSC UI「实际测试」看渲染后 HTML 是否符合预期（自动化做不了 UI 操作）；
   - 内容面自检：新版约/页是否被 Google 判为「个人主页聚合页」（简介+链接列表为主、正文文字密度低）——若是，可补充 200~400 字的正文叙述（职业经历叙事、为什么写这个博客、Web3 学习主线）；
   - 通道恢复后手动请求编入索引时，about 排首位（E-E-A-T 锚点 + 新版首抓被拒双因素）。
2. **索引侧掉出已积累 3 页**（roadmap、workplace-sop、加上 about 共 3 种掉型）——站内权重衰减的信号在加速：从「增量拒绝」（crawled 桶重爬不过）扩散到「存量翻船」（indexed 桶被撤）。内链模板从「值得做」升级为「急需」，建议本周拍板。
3. 抢救队列更新为 **14 URL**（原 12 + about + workplace-sop），排序建议：about → roadmap → workplace-sop → 其余。

## 四、执行备注

1. 批次 7 首次调用 30s 超时，重试即成功；10 个首轮 unknown 经 3 轮重试全部澄清（含 stablecoins 第 3 次）。
2. 每轮结果即时落盘 `_tmp/r43-*.tsv`；状态文件 python 重建 + 断言全过（掉出锚点、8 个自愈锚点、存量锚点）。

## 五、存档

- 快照：[indexing-latest.json](./indexing-latest.json)（今日）· [snapshots/indexing-2026-10-30.json](./snapshots/indexing-2026-10-30.json)（昨日）

---
*自动化任务 automation-8d94dd62 · 第 43 轮 · 无代码修复，报告本地 commit 不 push*
