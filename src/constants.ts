export interface Sticker {
  id: string;
  label: string; // e.g., "A1"
  imageUrl: string;
  isRevealed: boolean;
}

export const TOTAL_ITEMS = 40;
export const COLUMNS = 8;
export const ROWS = 5;

// Lista de imágenes locales
const STICKER_IMAGES = [
  '/src/stickers/width_105.webp',
  '/src/stickers/width_106.webp',
  '/src/stickers/width_108.webp',
  '/src/stickers/width_109.webp',
  '/src/stickers/width_114.webp',
  '/src/stickers/width_116 (1).webp',
  '/src/stickers/width_116.webp',
  '/src/stickers/width_117 (1).webp',
  '/src/stickers/width_117 (2).webp',
  '/src/stickers/width_117.webp',
  '/src/stickers/width_118.webp',
  '/src/stickers/width_122.webp',
  '/src/stickers/width_124 (1).webp',
  '/src/stickers/width_124.webp',
  '/src/stickers/width_132 (1).webp',
  '/src/stickers/width_132 (2).webp',
  '/src/stickers/width_132.webp',
  '/src/stickers/width_140.webp',
  '/src/stickers/width_142.webp',
  '/src/stickers/width_143 (1).webp',
  '/src/stickers/width_143.webp',
  '/src/stickers/width_155.webp',
  '/src/stickers/width_157.webp',
  '/src/stickers/width_162 (1).webp',
  '/src/stickers/width_162.webp',
  '/src/stickers/width_163.webp',
  '/src/stickers/width_164.webp',
  '/src/stickers/width_167.webp',
  '/src/stickers/width_169.webp',
  '/src/stickers/width_185.webp',
  '/src/stickers/width_188.webp',
  '/src/stickers/width_195.webp',
  '/src/stickers/width_199.webp',
  '/src/stickers/width_200 (1).webp',
  '/src/stickers/width_200 (2).webp',
  '/src/stickers/width_200 (3).webp',
  '/src/stickers/width_200 (4).webp',
  '/src/stickers/width_200 (5).webp',
  '/src/stickers/width_200.webp',
  '/src/stickers/width_96.webp',
];

// Generate grid coordinates (A1...H5)
export const generateGrid = (gameId: string = 'default'): Sticker[] => {
  const stickers: Sticker[] = [];
  const letters = "ABCDEFGH".split("");
  
  let count = 0;
  for (let r = 1; r <= ROWS; r++) {
    for (let c = 0; c < COLUMNS; c++) {
      const id = `sticker-${count}-${gameId}`;
      const label = `${letters[c]}${r}`;
      const imageUrl = STICKER_IMAGES[count] || STICKER_IMAGES[0]; 
      
      stickers.push({
        id,
        label,
        imageUrl,
        isRevealed: false,
      });
      count++;
    }
  }
  return stickers;
};
