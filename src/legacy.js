import './lesson-identity';
export const base = import.meta.env.BASE_URL;
export function script(path) {
  return new Promise((resolve, reject) => {
    const element = document.createElement('script');
    element.src = base + path;
    element.onload = resolve;
    element.onerror = () => reject(new Error(`无法加载 ${path}`));
    document.body.appendChild(element);
  });
}
export async function scripts(paths) { for (const path of paths) await script(path); }
