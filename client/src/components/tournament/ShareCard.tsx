import { useState } from 'react';
import Button from '../ui/Button';

interface ShareCardProps {
  slug: string;
  tournamentName: string;
}

export default function ShareCard({ slug, tournamentName }: ShareCardProps) {
  const url = `${window.location.origin}/live/${slug}`;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  return (
    <section
      className="relative border-y-4 border-double border-vermilion bg-paper-dim py-6 px-6 overflow-hidden"
      aria-label={`Share ${tournamentName}`}
    >
      <div className="flex items-start justify-between gap-8 flex-wrap">
        {/* Main content */}
        <div className="flex-1">
          <p className="eyebrow text-vermilion">Wire Service</p>
          <p className="font-display uppercase text-4xl text-ink leading-tight mt-2">
            Public Broadcast Link
          </p>
          <p className="mt-4 font-serif text-ink-soft">
            Transmit this address to spectators for live access.
          </p>

          {/* URL block */}
          <div className="mt-6 bg-paper border border-ink-mute p-4 overflow-x-auto">
            <code
              className="font-mono text-sm text-ink whitespace-nowrap block cursor-text select-all"
              aria-label={`Public broadcast URL: ${url}`}
            >
              {url}
            </code>
          </div>

          {/* Actions */}
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <Button variant="primary" size="sm" onClick={handleCopy} aria-label="Copy link to clipboard">
              {copied ? '✓ Copied' : 'Copy Link'}
            </Button>
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-cap text-ink hover:text-vermilion transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vermilion"
              aria-label={`Open broadcast link in new window`}
            >
              Open Live
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Corner badge */}
        <div className="text-center">
          <div
            className="stamp-badge animate-stamp text-xs leading-tight"
            style={{ fontSize: '10px', fontWeight: 'bold' }}
          >
            <span className="block">READ</span>
            <span className="block">ONLY</span>
            <span className="block text-vermilion mt-1">LIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
