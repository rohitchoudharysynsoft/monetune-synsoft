import type { MockScanResult } from '@/types/marketing';

function hashQuery(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) % 10000;
  }
  return Math.abs(hash);
}

function normalizeArtistName(raw: string): { artistLabel: string; sourceLabel: string } {
  const trimmed = raw.trim();
  const isSpotifyUrl = /spotify\.com/i.test(trimmed);

  if (isSpotifyUrl) {
    const slug = trimmed.split('/').filter(Boolean).pop()?.split('?')[0] ?? 'Spotify Artist';
    const readable = slug
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      artistLabel: readable.length > 26 ? 'Spotify Artist Profile' : readable,
      sourceLabel: 'Spotify link matched',
    };
  }

  return {
    artistLabel: trimmed,
    sourceLabel: 'Catalog name lookup',
  };
}

/**
 * Deterministic demo estimator used for interactive preview mode in the hero.
 * Ready to be swapped for a live Monetunes API call without touching UI components.
 */
export function generateMockScanResult(query: string): MockScanResult {
  const { artistLabel, sourceLabel } = normalizeArtistName(query);
  const seed = hashQuery(query.toLowerCase());

  const ukLow = 320 + (seed % 480);
  const deLow = 260 + ((seed * 3) % 410);
  const frLow = 190 + ((seed * 7) % 340);
  const jpLow = 210 + ((seed * 11) % 360);

  const totalLow = ukLow + deLow + frLow + jpLow;
  const totalHigh = Math.round(totalLow * 1.48);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  return {
    artistLabel,
    sourceLabel,
    societiesScanned: 214,
    matchedTerritories: 11 + (seed % 8),
    totalEstimate: `${fmt(totalLow)} – ${fmt(totalHigh)}`,
    rows: [
      {
        society: 'PRS for Music',
        territory: 'United Kingdom',
        streamType: 'Digital Mechanical',
        estimatedRange: `${fmt(ukLow)} – ${fmt(Math.round(ukLow * 1.45))}`,
        status: 'Unclaimed pool detected',
      },
      {
        society: 'GEMA',
        territory: 'Germany',
        streamType: 'Performance & Streaming',
        estimatedRange: `${fmt(deLow)} – ${fmt(Math.round(deLow * 1.5))}`,
        status: 'Unclaimed pool detected',
      },
      {
        society: 'SACEM',
        territory: 'France',
        streamType: 'Black Box Publishing',
        estimatedRange: `${fmt(frLow)} – ${fmt(Math.round(frLow * 1.48))}`,
        status: 'Reconciliation ready',
      },
      {
        society: 'JASRAC',
        territory: 'Japan',
        streamType: 'International Mechanical',
        estimatedRange: `${fmt(jpLow)} – ${fmt(Math.round(jpLow * 1.46))}`,
        status: 'Reconciliation ready',
      },
    ],
  };
}
