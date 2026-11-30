# 文创选品研究室

这是 2026 年 11 月 30 日上线的静态网页源码。图片和脚本随包提供，无需安装前端依赖。

## 本地预览

在本目录运行以下命令，然后打开 http://127.0.0.1:8000/ 。按 Ctrl+C 停止预览。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

## 常用文件

| 文件 | 内容 |
| --- | --- |
| dist/index.html、dist/style.css | 页面结构、排版与响应式样式 |
| dist/products.js、dist/photo-sizes.js | 选品资料、来源与图片尺寸 |
| dist/editions.js | 按周归档、专题成员与入选理由 |
| dist/app.js | 检索、筛选、详情和选品夹 |
| dist/poster.js、dist/cover.js、dist/gallery.js | 首页周选轮播、动态画廊与选品浏览交互 |
| dist/surface-motion.js | 方块浮雕、指针互动与发现体标题的网点显色 |
| dist/studio.js、dist/studio-data.js | AI 工坊、本地图案合成、PNG 导出和载体模板 |
| dist/assets/ | 本地图片、品牌素材及第三方许可 |

选品夹和打样笔记存储在使用者浏览器内。访问原始平台链接时需要联网。
