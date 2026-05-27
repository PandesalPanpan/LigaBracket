const KEY = 'ligabracket:viewerToken';

export function getViewerToken(): string {
  let v = localStorage.getItem(KEY);
  if (!v) {
    v = crypto.randomUUID();
    localStorage.setItem(KEY, v);
  }
  return v;
}
