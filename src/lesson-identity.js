const root = new URL(import.meta.env.BASE_URL, location.origin);
let version = 0;
let identity = null;
let pending = null;
let snapshotKey;

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  }
  return value;
}

export function getLessonIdentity() {
  return identity;
}

export async function readLessonIdentity() {
  const ticket = ++version;
  pending?.abort();
  const controller = new AbortController();
  pending = controller;
  identity = null;
  try {
    const response = await fetch(new URL('_identity', root), {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('无法确认宿主身份');
    const value = await response.json();
    if (ticket !== version) return null;
    identity = value.student ?? null;
    return identity;
  } catch (error) {
    if (ticket !== version || error.name === 'AbortError') return null;
    throw error;
  } finally {
    if (ticket === version) pending = null;
  }
}

export function requestLessonLogin() {
  const frame = window.frameElement;
  if (!frame) return false;
  frame.dispatchEvent(new CustomEvent('rdfz:lesson-identity'));
  return true;
}

window.addEventListener('message', event => {
  if (event.source !== window.parent || event.origin !== location.origin) return;
  if (event.data?.type !== 'rdfz:lesson-identity-changed') return;
  const key = JSON.stringify(stable(event.data.student ?? null));
  if (key === snapshotKey) return;
  snapshotKey = key;
  identity = null;
  readLessonIdentity().catch(() => {});
});

window.lessonIdentity = Object.freeze({
  requestLogin: requestLessonLogin,
  read: readLessonIdentity,
  current: getLessonIdentity
});
