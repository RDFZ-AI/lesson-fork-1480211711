# 智慧食堂课堂演示

本项目发布总控大屏和学生营养页面。唯一正式入口是构建产物的 `index.html`，请通过静态 HTTP 服务访问。

```bash
pnpm install --frozen-lockfile
pnpm run build
pnpm run preview
```

打开预览服务给出的地址。构建产物位于 `build/`，可整体部署到任意子目录；默认使用相对资源路径。若部署环境需要固定资源基址，构建时可设置 `VITE_BASE=/子目录/ pnpm run build`。页面间链接始终为相对 HTML 路径。

总控的 56 窗口参考数据来自 `web/data/forecast.json`；六窗口预测来自 `traffic/output/forecast.json`，由独立预测链路基于合成数据和演示参数生成，两者分别展示。冷链温度曲线及报警读取随站发布的样例 JSON，串口采集与预测脚本继续独立运行，详见 [冷链说明](coldchain/README.md) 和 [预测说明](traffic/README.md)。

发布数据位于 `public/data/`：包含脱敏或虚构的课堂样例，不是实时数据。营养值由菜谱估算，消费流水为模拟数据；家长推送和登录仅用于演示。原 SVG 图表、营养规则和交互保留在 `web/`。数据生成及字段说明见 [接口文档](web/docs/INTERFACE.md) 和 [营养规则](docs/营养评分规则.md)。
