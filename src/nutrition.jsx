import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '../web/nutrition/nutri.css';

flushSync(() => createRoot(document.getElementById('root')).render(<><header className="topbar"><div className="brand"><div className="code">03</div><div><div className="title">学生营养</div><div className="sub">Nutrition &amp; Recommend</div></div></div><nav className="tabs" id="tabs" aria-label="模块导航"/><div className="topright"><span className="stamp" id="stamp">数据更新 --</span><span className="whoami" id="whoami"/><a className="backlink" href="../index.html">返回首页 →</a></div></header><main id="main"/><footer><span>数据来源：演示菜单与模拟消费流水</span><span>营养数据与推荐均为脱敏样例</span></footer></>));
try {
  const response = await fetch('../data/nutrition-site.json');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  window.__NUTRI__ = await response.json();
  await import('../web/assets/js/icons.js');
  await import('../web/assets/js/charts.js');
  await import('../web/nutrition/nutri.js');
} catch (error) {
  document.getElementById('main').textContent = '数据加载失败，请通过静态服务器打开页面。';
  console.error(error);
}
