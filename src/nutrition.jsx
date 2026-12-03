import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '../web/nutrition/nutri.css';

flushSync(() => createRoot(document.getElementById('root')).render(<>
  <header className="topbar"><div className="brand"><div className="code">03</div><div><div className="title">学生营养</div><div className="sub">Nutrition &amp; Recommend</div></div></div><nav className="tabs" id="tabs" aria-label="模块导航"></nav><div className="topright"><span className="stamp" id="stamp">数据更新 --</span><span className="whoami" id="whoami"></span><a className="backlink" href="../index.html">返回首页 →</a></div></header>
  <main id="main"></main><footer><span>数据来源：菜谱营养估算与模拟消费流水</span><span>课堂演示样例</span></footer>
</>));
await import('../web/assets/js/icons.js');
await import('../web/assets/js/charts.js');
const response = await fetch(new URL(import.meta.env.BASE_URL === './' ? '../' : import.meta.env.BASE_URL, location.href).href + 'data/nutrition-site.json');
if (!response.ok) throw new Error('营养样例数据加载失败');
window.__NUTRI__ = await response.json();
await import('../web/nutrition/nutri.js');
