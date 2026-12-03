import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import '../web/assets/css/app.css';

flushSync(() => createRoot(document.getElementById('root')).render(<>
  <div className="app"><aside className="sidebar" id="sidebar"></aside><main className="main"><div className="topbar" id="topbar"></div><div className="view" id="view"></div><footer className="foot" id="foot"></footer></main></div>
  <div className="toast" id="toast" role="status" aria-live="polite"></div>
</>));
await import('../web/assets/js/icons.js');
await import('../web/assets/js/charts.js');
await import('../web/assets/js/platform.js');
await import('../web/assets/js/pages.js');
await import('../web/assets/js/modules/coldchain.js');
await import('./forecast-six.js');
await import('../web/assets/js/app.js');
