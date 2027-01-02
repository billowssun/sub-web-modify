# 这个部署和上游的差别

上游项目：[youshandefeiyang/sub-web-modify](https://github.com/youshandefeiyang/sub-web-modify)。本仓库在它的基础上改了下面这些，合并上游更新时请保留。

- **SEO**：全部在 `scripts/seo.js`，`yarn build` 的最后一步运行，把内容写进 `dist/index.html`；`package.json` 的 build 命令里引用了它。
- **分享图、站点地图、错误页**：`public/` 里的 `og.jpg`、`robots.txt`、`sitemap.xml`、`404.html`。
- **国内搜索不收录**：`public/robots.txt` 拦住百度、搜狗、360、神马、头条等的爬虫，谷歌和必应照常。页面上不要加 `noindex`，那会连谷歌一起去掉。必应国内版和国际版用同一个爬虫，分不开。
- **默认验证证书**：`src/views/Subconverter.vue` 里 `scv` 默认是 `false`，上游默认是 `true`。需要时在“更多选项”里手动勾。
- **不弹广告**：`src/views/Subconverter.vue` 里删掉了 `this.tanchuang();` 这一行调用。弹窗函数本身保留原样，因为上游常改里面的文字，删掉函数会每次都冲突。
- **下载页**：`public/download.html` 去掉了广告和外部脚本。
- 发布分支是 `master`。

## 合并上游后看一眼

1. 构建能不能通过。SEO 内容没写进去时，构建会直接报错，不会悄悄上线。
2. 打开网站，看功能正常。
3. 看网页源码里的标题、说明和规范网址（canonical）还是这个站自己的。

## 更新方式

自动：`.github/workflows/fork-upstream-sync.yml` 每半小时看一次上游。有新内容时先合并，再按 Cloudflare 的方式构建并检查：SEO 内容还在，国内爬虫仍被拦、谷歌没被拦，证书验证默认开启，广告和访客统计没有回来。全部通过才推到发布分支。有冲突或检查不过就什么都不推，网站停在旧版，照常能开，GitHub 会发邮件提醒。

手动处理冲突时用合并（merge），不要用 GitHub 页面上 Sync fork 里的 Discard commits，那会把这里的改动全部丢掉。

仓库连续 60 天没有任何提交时，GitHub 会停掉定时任务并发邮件，到 Actions 页面点一下 Enable 就恢复。
