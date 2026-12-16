export interface NavLinkItem {
  label: string;
  href: string;
}

export interface UseCaseItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
}

export type SocietyNodeId = 'prs' | 'gema' | 'sacem' | 'ascap' | 'jasrac' | 'more';

export interface SocietyNode {
  id: SocietyNodeId;
  name: string;
  territory: string;
  royaltyTypes: string;
  side: 'left' | 'right';
  row: 0 | 1 | 2;
  /** Coordinates in the 560x380 SVG network stage */
  cx: number;
  cy: number;
}

export interface MarqueeSociety {
  id: string;
  name: string;
  territory: string;
}

export interface RoyaltyEstimateRow {
  society: string;
  territory: string;
  streamType: string;
  estimatedRange: string;
  status: 'Unclaimed pool detected' | 'Reconciliation ready';
}

export interface MockScanResult {
  artistLabel: string;
  sourceLabel: string;
  societiesScanned: number;
  matchedTerritories: number;
  totalEstimate: string;
  rows: RoyaltyEstimateRow[];
}
