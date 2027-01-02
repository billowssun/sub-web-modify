# 这个部署和上游的差别

上游项目：[youshandefeiyang/sub-web-modify](https://github.com/youshandefeiyang/sub-web-modify)。本仓库在它的基础上改了下面这些，合并上游更新时请保留。

- **SEO**：全部在 `scripts/seo.js`，`yarn build` 的最后一步运行，把内容写进 `dist/index.html`；`package.json` 的 build 命令里引用了它。
- **分享图、站点地图、错误页**：`public/` 里的 `og.jpg`、`robots.txt`、`sitemap.xml`、`404.html`。
- **去掉了广告弹窗和外部脚本**：在 `public/download.html`，合并后不要让它们回来。
- 发布分支是 `master`。

## 合并上游后看一眼

1. 构建能不能通过。SEO 内容没写进去时，构建会直接报错，不会悄悄上线。
2. 打开网站，看功能正常。
3. 看网页源码里的标题、说明和规范网址（canonical）还是这个站自己的。

## 更新方式

用合并（merge）把上游加进来，不要用 GitHub 页面上 Sync fork 里的 Discard commits，那会把这里的改动全部丢掉。
