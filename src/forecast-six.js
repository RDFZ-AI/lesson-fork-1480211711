(function () {
  const P = window.Platform;
  P.registerPage({
    id: 'forecast-six', label: '六窗口预测', icon: 'chart',
    render(ctx) {
      const data = ctx.data['forecast-six'];
      if (!data || !data.windows.length) return '<div class="empty">六窗口预测数据加载失败</div>';
      const windows = data.windows;
      const labels = windows[0].points.map(p => p.ts);
      const max = Math.max(1, ...windows.flatMap(w => w.points.map(p => p.wait_min)));
      const colors = ['#38bdf8', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#fb923c'];
      const lines = windows.map((w, i) => '<polyline fill="none" stroke="' + colors[i % colors.length] + '" stroke-width="2" points="' + w.points.map((p, j) => (40 + j * 100) + ',' + (180 - p.wait_min / max * 150)).join(' ') + '"/>').join('');
      const legend = windows.map((w, i) => '<span style="color:' + colors[i % colors.length] + ';margin-right:20px">● ' + P.esc(w.name) + '</span>').join('');
      return P.ui.hero({ title: '六窗口预测', subtitle: '独立预测链路的模拟样例 · 未来 30 分钟等待时间' }) + '<div class="card"><h3>预计等待时间（分钟）</h3><p>纵轴最大值：' + max.toFixed(1) + ' 分钟</p><svg viewBox="0 0 580 210" role="img" aria-label="六窗口等待时间预测折线图" style="width:100%;max-width:800px"><path d="M40 20V180H550" fill="none" stroke="currentColor" opacity=".4"/>' + lines + labels.map((t, i) => '<text x="' + (40 + i * 100) + '" y="200" fill="currentColor" font-size="11" text-anchor="middle">' + P.esc(t) + '</text>').join('') + '</svg><p>' + legend + '</p></div>';
    }
  });
})();
