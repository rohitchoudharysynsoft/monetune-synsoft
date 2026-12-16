import type { NavLinkItem, UseCaseItem } from '@/types/marketing';

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Pricing', href: '#top' },
  { label: 'Partners', href: '#societies' },
  { label: 'How it works', href: '#societies' },
];

export const USE_CASE_ITEMS: UseCaseItem[] = [
  {
    title: 'For Booking Agencies',
    description: 'Capture unclaimed live performance and international touring royalties.',
    href: '#societies',
  },
  {
    title: 'For Management Agencies',
    description: 'Audit client catalogs and unlock global revenue with transparent reporting.',
    href: '#top',
  },
  {
    title: 'For Songwriters',
    description: 'Collect global mechanical and performance income without giving up rights.',
    href: '#top',
  },
  {
    title: 'For Record Labels',
    description: 'Reconcile entire rosters across 200+ collection societies worldwide.',
    href: '#societies',
  },
  {
    title: 'For Producers',
    description: 'Find missing publishing royalties across global streaming and broadcast pools.',
    href: '#top',
  },
  {
    title: 'For Artists',
    description: 'Recover black box royalties that belong to you. Keep 100% ownership.',
    href: '#top',
    badge: 'Popular',
  },
];
