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

现有 Netlify 站点跟踪 `main`，发布目录为 `web`。PR 合并后会触发线上部署。选品名称、商品 ID、图片和原始来源应一一对应。
