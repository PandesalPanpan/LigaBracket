const KEY = 'ligabracket:editTokens';

function read(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
}

function write(map: Record<string, string>): void {
  localStorage.setItem(KEY, JSON.stringify(map));
}

export function saveEditToken(tournamentId: string, token: string): void {
  const m = read();
  m[tournamentId] = token;
  write(m);
}

export function getEditToken(tournamentId: string): string | null {
  return read()[tournamentId] ?? null;
}

export function clearEditToken(tournamentId: string): void {
  const m = read();
  delete m[tournamentId];
  write(m);
}
