// 此模块不控制演示账号、页面初始化或样例数据。
const root = new URL(location.href);
root.search = '';
root.hash = '';
if (/\/(dashboard|nutrition)\/index\.html$/.test(root.pathname)) {
  root.pathname = root.pathname.replace(/(dashboard|nutrition)\/index\.html$/, '');
} else if (/\/index\.html$/.test(root.pathname)) {
  root.pathname = root.pathname.replace(/index\.html$/, '');
} else if (!root.pathname.endsWith('/')) {
  root.pathname += '/';
}

// 使用文档的实际挂载目录，保留教师入口前缀。
for (const link of document.querySelectorAll('a.card[href]')) {
  const target = link.getAttribute('href');
  if (target === './dashboard/index.html' || target === './nutrition/index.html') {
    link.href = new URL(target, root).href;
  }
}

let student = null;
let confirmed = false;
let generation = 0;
let pending = null;
let snapshotKey;
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}

async function confirmIdentity() {
  const current = ++generation;
  pending?.abort();
  const controller = new AbortController();
  pending = controller;
  student = null;
  confirmed = false;
  try {
    const response = await fetch(new URL('_identity', root), {
      credentials: 'same-origin', cache: 'no-store', signal: controller.signal
    });
    if (!response.ok) throw new Error('身份确认失败');
    const snapshot = await response.json();
    if (current !== generation) return null;
    student = snapshot?.student ?? null;
    confirmed = true;
    return student;
  } catch {
    return null;
  } finally {
    if (current === generation) pending = null;
  }
}

// 必须先监听，再异步读取；宿主快照只触发确认，不弹窗、不刷新页面。
window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== location.origin) return;
  if (event.data?.type !== 'rdfz:lesson-identity-changed') return;
  const key = JSON.stringify(canonical(event.data.student ?? null));
  if (key === snapshotKey) return;
  snapshotKey = key;
  void confirmIdentity();
});

function requestLogin() {
  // 仅供明确的用户主动操作调用。
  const frame = window.frameElement;
  if (!frame) return false;
  frame.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
  return true;
}

window.LessonIdentity = Object.freeze({
  requestLogin,
  confirmIdentity,
  getIdentity: () => ({ confirmed, student })
});
void confirmIdentity();
