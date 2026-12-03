# 智慧食堂综合管理与健康分析系统

课堂演示包括总控大屏和学生营养页，统一从构建后的静态站点进入。页面使用随站发布的脱敏样例，不连接现场设备或真实学生信息；家长推送为模拟操作。

## 构建与启动

需要 Node.js 20.19+ 或 22.12+ 和 pnpm 11（项目锁定 pnpm 11.13.1）。在仓库根目录执行：

```bash
pnpm install --frozen-lockfile
pnpm run build
python3 -m http.server 8600 --directory dist
```

打开 <http://localhost:8600/>，从总入口进入大屏或营养页。`dist/` 是可部署的静态目录，包含 `index.html` 和全部资源；无需开发服务器或后端，但浏览器需要通过 HTTP(S) 读取 JSON。

部署到子路径时，在构建时指定以斜杠开头和结尾的基址，例如：

```bash
VITE_BASE_PATH=/classroom/ pnpm run build
```

将 `dist/` 的内容托管在服务器的 `/classroom/` 下，访问 `/classroom/`。资源、页面导航与样例 JSON 请求均使用该基址；更改基址后需要重新构建。

## 数据与教学内容

- 总控的 56 窗口估算来自 `web/data/forecast.json`，使用旧的大屏样例契约；「六窗口预测样例」来自 `traffic/output/forecast.json` 的随站副本 `web/data/forecast-six.json`，展示独立预测链路的合成结果。二者不互相覆盖。
- 冷链页面读取 `web/data/coldchain.json`，保留温度曲线、阈值和报警记录。串口采集与预测脚本仍独立运行，参见 [coldchain/README.md](coldchain/README.md) 和 [traffic/README.md](traffic/README.md)；本次发布不包含实时采集服务。
- 营养页面读取 `web/data/nutrition-site.json`，保留评分、推荐、登录演示和周报交互。更新相关源数据后可运行 `python3 tools/sync_nutrition_site.py` 重新生成该文件，检查脱敏后再构建。规则见 [营养评分规则](docs/营养评分规则.md) 和 [推荐规则](docs/推荐规则.md)。
- 其他大屏样例位于 `web/data/`，SVG 图表和页面实现位于 `web/assets/`。更新样例后需重新构建部署。

项目介绍见 [PROJECT_INTRO.md](PROJECT_INTRO.md)，历史 Streamlit 实现保存在 `archived/`。
