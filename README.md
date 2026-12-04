# 文创选品研究室 · Netlify 公开版源码

[查看当前线上版本](https://doudou-object-index.netlify.app/)

## 本地预览

在解压后的项目根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1 --directory web` ，然后打开 http://127.0.0.1:8000/ 。站点使用原生 HTML、CSS 和 JavaScript，无需安装依赖。

## 修改位置

| 内容 | 文件 |
| --- | --- |
| 首页与样式 | `web/index.html`、`web/style.css` |
| 全库、瀑布流与筛选 | `web/app.js`、`web/gallery.js` |
| 商品与来源信息 | `web/products.js`、`web/photo-sizes.js` |
| 周刊和专题 | `web/editions.js` |
| 商品图 | `web/assets/catalogue/` |
| Design 360° 特辑 | `web/award-works.js`、`web/awards.js`、`web/assets/award360/` |
| 趋势线索 | `web/trends.js` |
| AI 工坊预览 | `web/studio.js`、`web/studio-data.js` |

商品 ID、图片路径和尺寸索引需要对应。趋势页只展示已核验且有商品图的资料。静态预览会读取站内选品作为备用数据。

## 部署

Netlify 的发布目录为 `web`，可从 Git 仓库导入。随包的 `netlify.toml` 将趋势读取请求转到现有公开接口。AIHOT 后台及发布凭证由站点管理者单独维护。

## 交给其他 Agent 修改

将本仓库地址、线上预览链接和本次修改要求发给 Agent。让它从 `main` 开分支，完成桌面端与移动端检查后提交 PR。仓库协作者可直接推送工作分支，其他贡献者可从自己的 Fork 发起 PR。

日常采集和 PR 合入 `main`。Netlify 生产站跟踪 `production` 分支，发布目录为 `web`。选品名称、商品 ID、图片和原始来源应一一对应。

## 自动审核与上线

新增条目经来源与商品图匹配、类目排除、原图分辨率、清晰度、主体完整性、留白和去重检查后自动进入选品池。公开数据只包含已入库商品。白底处理影响轮廓时，允许通过视觉检查的干净原图按原比例入库，并标为场景图。

GitHub Actions 每天 09:00（上海时间）查询 V&A 官方商品页作为补充，合格条目提交到主分支，等待周发布。手动运行工作流时可选择仅预检。已登录平台采集在本机进行，优先小红书、抖店补充；批次和淘汰原因保留在本机。只有同一原帖或商品页的清晰实物图可进入该批次。

- 安装依赖：`npm ci --prefix tools`
- 仅预检：`node tools/aihot-daily-sync.mjs --dry-run`
- 处理本机模型已筛的批次：`node tools/aihot-daily-sync.mjs --batch /path/to/reviewed.json`
- 策略与图片阈值：`tools/aihot-curation-config.json`

Orca 每日 10:30 采集小红书和抖店，11:30 巡查。每周五 17:00（北京时间）将主分支累计的站点变更一次发布到 [GitHub Pages](https://conafore.github.io/doudou-object-index/) 和额度可用的 Netlify。GitHub Pages 使用 `gh-pages` 分支。两个站点分别对比内容，无变更时跳过。运行 `bash tools/weekly-release.sh` 可预检，周任务使用 `--publish`，允许同步 Netlify 时再加 `--netlify`。
