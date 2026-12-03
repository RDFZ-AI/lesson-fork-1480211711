import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../web/assets/css/app.css';
import { base, scripts } from './legacy';
function App() {
  useEffect(() => {
    window.DEMO_BASE = base;
    scripts(['assets/js/icons.js', 'assets/js/charts.js', 'assets/js/platform.js', 'assets/js/pages.js', 'assets/js/modules/coldchain.js', 'assets/js/modules/forecast-six.js', 'assets/js/app.js']).catch(error => { document.getElementById('view').textContent = error.message; });
  }, []);
  return <><div className="app"><aside className="sidebar" id="sidebar"/><main className="main"><div className="topbar" id="topbar"/><div className="view" id="view"/><footer className="foot" id="foot"/></main></div><div className="toast" id="toast" role="status" aria-live="polite"/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
