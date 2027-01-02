// 这个部署自己的搜索信息，全部集中在这个文件，不改上游的 index.html。
// 构建时先去掉上游写的标题、说明、分享信息，再放进下面这一份，所以合并上游更新不会冲掉。
// yarn build 的最后一步：改 dist 里的网页。
const fs = require('fs')
const path = require('path')

const HEAD = `<title>在线订阅转换工具 - Clash、Surge、Quantumult X、sing-box 格式互转</title>
    <meta name="description" content="把一种客户端的订阅换成另一种能用的格式，支持 Clash、Surge、Quantumult X、Shadowrocket 和 sing-box。转换由你选的后端完成，可以填自己的后端地址。基于开源项目 sub-web-modify。">
    <link rel="canonical" href="https://sub.pddshop.cc/">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="在线订阅转换工具">
    <meta property="og:locale" content="zh_CN">
    <meta property="og:title" content="在线订阅转换工具 - Clash、Surge、Quantumult X、sing-box 格式互转">
    <meta property="og:description" content="把一种客户端的订阅换成另一种能用的格式，支持 Clash、Surge、Quantumult X、Shadowrocket 和 sing-box。转换由你选的后端完成，可以填自己的后端地址。基于开源项目 sub-web-modify。">
    <meta property="og:url" content="https://sub.pddshop.cc/">
    <meta property="og:image" content="https://sub.pddshop.cc/og.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="在线订阅转换工具 - Clash、Surge、Quantumult X、sing-box 格式互转">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebApplication", "name": "在线订阅转换工具", "url": "https://sub.pddshop.cc/", "description": "把一种客户端的订阅换成另一种能用的格式，支持 Clash、Surge、Quantumult X、Shadowrocket 和 sing-box。转换由你选的后端完成，可以填自己的后端地址。基于开源项目 sub-web-modify。", "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "inLanguage": "zh-CN", "isBasedOn": "https://github.com/youshandefeiyang/sub-web-modify"}</script>`

// 脚本运行前显示，运行后由页面替换
const INTRO = `<main style="max-width:680px;margin:0 auto;padding:12vh 20px;line-height:1.8">
<h1>在线订阅转换工具</h1>
<p>把一种客户端的订阅换成另一种能用的格式，支持 Clash、Surge、Quantumult X、Shadowrocket 和 sing-box。</p>
<p>转换由所选后端完成，订阅内容会发给它。想完全自己掌握，请填自己的后端地址。</p>
<p>本站部署的是开源项目 <a href="https://github.com/youshandefeiyang/sub-web-modify">youshandefeiyang/sub-web-modify</a>。</p>
</main>`

// 构建时网页已经压缩，属性可能不带引号
const STRIP = [
  /<title>[\s\S]*?<\/title>/g,
  /<meta\s[^>]*?name=["']?(?:keywords|description)\b[^>]*>/g
]

const file = path.join(__dirname, '..', 'dist', 'index.html')
const html = fs.readFileSync(file, 'utf8')
const out = STRIP.reduce((text, pattern) => text.replace(pattern, ''), html)
  .replace('</head>', () => HEAD + '</head>')
  .replace(/<div id=["']?app["']?><\/div>/, () => `<div id="app">${INTRO}</div>`)
if (!out.includes(HEAD) || !out.includes(INTRO)) {
  throw new Error('index.html 的结构变了，SEO 内容没有写进去，请检查 scripts/seo.js')
}
fs.writeFileSync(file, out)
console.log('SEO 内容已写入 dist/index.html')
