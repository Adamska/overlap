import type { Group } from '@/types/atlas';

export const PALETTE = {
  obsidian: '#06070A',
  alabaster: '#F3F1EC',
  gold: '#F59E0B',
  verdigris: '#2DD4BF',
  pearl: '#F8FAFC',
  hairline: 'rgba(255, 255, 255, 0.08)',
} as const;

export const GROUP_COLOR: Record<Group, string> = {
  women: PALETTE.gold,
  men: PALETTE.verdigris,
};

export const GROUP_LABEL: Record<Group, string> = {
  women: 'Women',
  men: 'Men',
};
