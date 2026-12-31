// sitemap 过滤规则（astro.config.mjs 的 filter 与 scripts/checks 产物对账共用，避免两处规则漂移）。
// tag/分类聚合页、搜索页、web3 概念聚合页与博客分页是薄页，不进 sitemap（页面仍可被抓取），
// 把抓取预算留给文章与专栏。
export function isSitemapExcluded(pathname: string): boolean {
  if (/^\/(tags|categories|search|web3\/concept)(\/|$)/.test(pathname)) return true;
  // 博客分页 /blog/2/ /blog/3/ …（纯数字段），/blog/ 本身保留
  if (/^\/blog\/\d+(\/)?$/.test(pathname)) return true;
  return false;
}
