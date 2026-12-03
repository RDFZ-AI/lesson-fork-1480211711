import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../web/nutrition/nutri.css';
import { base, scripts } from './legacy';
function App() {
  useEffect(() => {
    (async () => {
      const response = await fetch(base + 'data/nutrition-site.json');
      if (!response.ok) throw new Error('无法加载营养样例数据');
      window.__NUTRI__ = await response.json();
      await scripts(['assets/js/icons.js', 'assets/js/charts.js', 'nutrition/nutri.js']);
    })().catch(error => { document.getElementById('main').textContent = error.message; });
  }, []);
  return <><header className="topbar"><div className="brand"><div className="code">03</div><div><div className="title">学生营养</div><div className="sub">Nutrition &amp; Recommend</div></div></div><nav className="tabs" id="tabs" aria-label="模块导航"/><div className="topright"><span className="stamp" id="stamp">数据更新 --</span><span className="whoami" id="whoami"/><a className="backlink" href={base + 'dashboard/'}>总控大屏 →</a><a className="backlink" href={base}>总入口</a></div></header><main id="main"/><footer><span>数据来源：脱敏样例菜谱、模拟流水、营养评分与推荐规则</span><span>课堂演示 · 静态样例</span></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
