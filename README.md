# 海大合同官网首页复刻

**在线访问：https://lh-0909.github.io/haida-contract-site/**

参考页面：https://val.qq.com/main.html

## 静态发布（GitHub Pages）

`docs/` 是发布目录，由 `node build-static.cjs` 生成：复制页面、样式、脚本与压缩后的素材，并把新闻、视频、赛事、轮播数据指向本地快照 `docs/data`。

修改源码后重新发布：

```powershell
node build-static.cjs
git add -A
git commit -m "更新"
git push origin main
```

推送后 GitHub Pages 会自动重建，约 1 分钟生效。

## 本地启动

需要 Node.js 18 或更新版本。运行页面本身无需安装依赖。

```powershell
cd D:\LH\valorant-replica
npm start
```

浏览器访问 http://localhost:5173 。也支持 /main.html 和 /index.html。

自定义端口：`$env:PORT=8080; npm start`。

## 实现

使用抓取时官网的 HTML、CSS、JavaScript、图片和字体，通过本地服务改写资源地址。API 数据使用本地快照，保留轮播、导航下拉、英雄选择、武器选择、地图切换、滚动动画及移动端样式。未缓存资源首次访问时由服务下载并缓存。新闻、活动、下载和其他子页面入口保留原站目标。

- `index.html`：可编辑的首页。
- `css/`：可编辑的官网样式。
- `js/`：可编辑的原始交互代码。
- `server.cjs`：本地资源服务，编码转换、地址改写及缓存回放。
- `manifest.json`：资源 URL、文件名与类型映射。
- `cache/`：本地资源与 API 数据快照。
- `reference/`：原站与本地截图、验证数据。

本地服务跳过日志上报请求。账户登录、支付、游戏下载、官方视频服务及外链子页面依赖原站服务，未实现其后台业务。

## 已验证

同一 Chrome 环境，同一视口进行截图比较：

| 视口 | 首屏变化像素比例（通道差值 > 10） |
| --- | ---: |
| 1920 × 1080 | 0% |
| 1440 × 900 | 0% |
| 390 × 844 | 约 0.0398% |

桌面五个主要区块的位置与高度一致；1920 视口的页面高度均为 6316。浏览器未发现脚本异常和失败请求。已验证英雄从“遐思”切换至“铁臂”，武器从“追猎”切换至“标配”，地图由“霓虹町”切换至“亚海悬城”。

上述数值针对本次抓取和已测试画面；未代表全部滚动位置、动画时刻和浏览器环境都已实现像素零差异。

## 复验

安装开发依赖后可运行：

```powershell
npm install
npm test
node compare.cjs
node interactions.cjs
```

脚本默认使用 `C:/Program Files/Google/Chrome/Application/chrome.exe`，其他机器需调整浏览器路径。`compare.cjs` 会访问原站重新获取比较基准，官网内容变化会影响结果。
