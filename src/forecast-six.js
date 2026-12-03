(function () {
  const P = window.Platform;
  P.registerPage({
    id: 'forecast-six', label: '六窗口预测', icon: 'trend',
    render(ctx) {
      const data = ctx.data['forecast-six'];
      if (!data) return '六窗口预测样例加载失败';
      const rows = data.windows.flatMap(w => w.points.map(p => [w.name, p.ts, p.people, p.wait_min, p.level, p.confidence]));
      return P.ui.hero({ eyebrow: '独立预测链路 · 样例', title: '六窗口预测', subtitle: '来源：traffic/output/forecast.json，合成数据和演示参数；与总控 56 窗口样例分别展示。' }) +
        P.ui.panel({ title: '未来 30 分钟预测', sub: '生成时间：' + data.generated_at + ' · 每 5 分钟', body: P.ui.table(['窗口', '时间', '人数', '等待（分钟）', '状态', '置信度'], rows) });
    }
  });
})();
