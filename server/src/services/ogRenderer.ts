interface Input {
  name: string;
  teamsCount: number;
  status: 'pending' | 'in_progress' | 'completed';
  winner: string | null;
  format: 'single' | 'double';
}

function escape(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]!));
}

export function renderOg(input: Input): string {
  const stamp = input.status === 'completed' ? 'FINAL' : input.status === 'in_progress' ? 'LIVE' : 'ENTRIES OPEN';
  const sub = input.status === 'completed' && input.winner
    ? `Champion · ${input.winner}`
    : `${input.teamsCount} entries · ${input.format === 'double' ? 'Double-Elim' : 'Single-Elim'}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F1EADB"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#14110D" stroke-width="6"/>
  <text x="80" y="140" font-family="Archivo Black, sans-serif" font-size="36" fill="#C8321E" letter-spacing="6">LIGABRACKET · WIRE SERVICE</text>
  <text x="80" y="320" font-family="Archivo Black, sans-serif" font-size="110" fill="#14110D">${escape(input.name)}</text>
  <text x="80" y="400" font-family="Fraunces, serif" font-style="italic" font-size="36" fill="#2A241D">${escape(sub)}</text>
  <g transform="translate(900 500)">
    <rect x="-40" y="-50" width="220" height="80" fill="#C8321E"/>
    <text x="70" y="6" font-family="Archivo Black, sans-serif" font-size="44" fill="#F1EADB" text-anchor="middle">${escape(stamp)}</text>
  </g>
</svg>`;
}
