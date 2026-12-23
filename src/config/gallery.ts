import { withBase } from './assets.ts';

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Explicit ordered manifest for all 15 original photographs in `public/gallery/`.
 * Order matches numeric filenames (1.jpeg through 15.jpeg).
 * Dimensions match inspected source files exactly to preserve aspect ratio and avoid layout shift.
 * Original files are served directly with zero compression, resizing, or cropping.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: '1', src: withBase('gallery/1.jpeg'), width: 960, height: 1280, alt: 'Akansha and Trishal wedding photograph 1' },
  { id: '2', src: withBase('gallery/2.jpeg'), width: 851, height: 1280, alt: 'Akansha and Trishal wedding photograph 2' },
  { id: '3', src: withBase('gallery/3.jpeg'), width: 960, height: 1280, alt: 'Akansha and Trishal wedding photograph 3' },
  { id: '4', src: withBase('gallery/4.jpeg'), width: 960, height: 1280, alt: 'Akansha and Trishal wedding photograph 4' },
  { id: '5', src: withBase('gallery/5.jpeg'), width: 851, height: 1280, alt: 'Akansha and Trishal wedding photograph 5' },
  { id: '6', src: withBase('gallery/6.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 6' },
  { id: '7', src: withBase('gallery/7.jpeg'), width: 1280, height: 853, alt: 'Akansha and Trishal wedding photograph 7' },
  { id: '8', src: withBase('gallery/8.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 8' },
  { id: '9', src: withBase('gallery/9.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 9' },
  { id: '10', src: withBase('gallery/10.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 10' },
  { id: '11', src: withBase('gallery/11.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 11' },
  { id: '12', src: withBase('gallery/12.jpeg'), width: 853, height: 1280, alt: 'Akansha and Trishal wedding photograph 12' },
  { id: '13', src: withBase('gallery/13.jpeg'), width: 960, height: 1280, alt: 'Akansha and Trishal wedding photograph 13' },
  { id: '14', src: withBase('gallery/14.jpeg'), width: 720, height: 1280, alt: 'Akansha and Trishal wedding photograph 14' },
  { id: '15', src: withBase('gallery/15.jpeg'), width: 1280, height: 853, alt: 'Akansha and Trishal wedding photograph 15' },
];
