import React from 'react';
import { createRoot } from 'react-dom/client';
import './home.css';
import './lesson-identity';
const base = import.meta.env.BASE_URL;
createRoot(document.getElementById('root')).render(<main><p className="eyebrow">SMART CANTEEN · CLASSROOM DEMO</p><h1>智慧食堂综合管理与健康分析系统</h1><p>从食堂运行到学生营养，用脱敏样例探索数据如何支持决策。</p><div className="cards"><a href={`${base}dashboard/`}><h2>总控大屏 →</h2><p>客流预测、楼层分流、营养分析与冷链温控预警</p></a><a href={`${base}nutrition/`}><h2>学生营养 →</h2><p>六维营养评分、缺口推荐、学生周报与管理视图</p></a></div><p>课堂演示使用随站发布的样例数据。</p></main>);
