(function (global) {
  const P = global.Platform;
  P.registerPage({
    id: 'forecast-six', label: '六窗口预测样例', icon: 'trend',
    render: function (ctx) {
      const data = ctx.data['forecast-six'];
      if (!data || !data.windows) return P.ui.alert('无法加载六窗口预测样例');
      const rows = data.windows.flatMap(w => w.points.map(p => [P.esc(w.name), P.esc(p.ts), P.esc(p.people), P.esc(p.wait_min), P.esc(p.level)]));
      return P.ui.hero({eyebrow: 'TRAFFIC / SIX WINDOWS', title: '六窗口预测样例', subtitle: '来源：traffic/output/forecast.json，独立预测链路生成的合成数据；与总控大屏的 56 窗口样例分别展示。', stats: [{label:'窗口数', value:data.windows.length, sub:'独立预测链路'}, {label:'预测间隔', value:data.granularity_min + ' 分钟', sub:'未来 ' + data.horizon + ' 个时段'}, {label:'生成时间', value:data.generated_at, sub:'样例数据'}]}) + P.ui.panel({title:'各窗口预测', sub:'各时段预测人数与等待时间', icon:'trend', body:P.ui.table(['窗口','时间','人数','等待（分钟）','拥堵等级'], rows)});
    }
  });
})(window);
