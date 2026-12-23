export type ThemeId =
  | 'burgundy'
  | 'peacock'
  | 'ochre'
  | 'rosewood'
  | 'soft-rosewood'
  | 'misty-sapphire'
  | 'soft-apricot'
  | 'butter-yellow';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  /** Exact authoritative HEX swatches supplied for each palette (5 or 6 colours). */
  swatches: readonly string[];
}

export const DEFAULT_THEME_ID: ThemeId = 'burgundy';

/**
 * Single source of truth for all eight predefined colour themes.
 * HEX values are immutable and match the corresponding `[data-theme]` token
 * definitions in `src/styles/tokens.css`.
 */
export const THEME_PALETTES: readonly ThemePalette[] = [
  {
    id: 'burgundy',
    name: 'Original Burgundy',
    swatches: ['#421925', '#542332', '#35141D', '#C5A36A', '#F2E6D2'],
  },
  {
    id: 'peacock',
    name: 'Royal Peacock',
    swatches: ['#102B35', '#174D55', '#24736D', '#C5A15A', '#F0E7D5'],
  },
  {
    id: 'ochre',
    name: 'Antique Gold & Ochre',
    swatches: ['#302313', '#51401F', '#806322', '#B28A3E', '#E7D6AE'],
  },
  {
    id: 'rosewood',
    name: 'Rosewood & Antique Blush',
    swatches: ['#301923', '#512638', '#793C55', '#A96879', '#C99A9B', '#F0E3D8'],
  },
  {
    id: 'soft-rosewood',
    name: 'Soft Rosewood & Powder Blush',
    swatches: ['#59414B', '#896775', '#B28B96', '#D6B4B8', '#EAD5D5', '#F6ECE7'],
  },
  {
    id: 'misty-sapphire',
    name: 'Misty Sapphire & Champagne',
    swatches: ['#344B61', '#718DA5', '#AFC3D2', '#D9E4EA', '#C8B58D', '#F4F0E6'],
  },
  {
    id: 'soft-apricot',
    name: 'Soft Apricot & Champagne',
    swatches: ['#80513D', '#B87858', '#D99A76', '#EBC1A3', '#F3DCC5', '#FAF1E6'],
  },
  {
    id: 'butter-yellow',
    name: 'Butter Yellow & Soft Marigold',
    swatches: ['#75602F', '#A68A45', '#C8AC64', '#E0CA8D', '#F0E2B9', '#FAF5E8'],
  },
] as const;
