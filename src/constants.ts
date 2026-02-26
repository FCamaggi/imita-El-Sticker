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
  '/stickers/width_105.webp',
  '/stickers/width_106.webp',
  '/stickers/width_108.webp',
  '/stickers/width_109.webp',
  '/stickers/width_114.webp',
  '/stickers/width_116 (1).webp',
  '/stickers/width_116.webp',
  '/stickers/width_117 (1).webp',
  '/stickers/width_117 (2).webp',
  '/stickers/width_117.webp',
  '/stickers/width_118.webp',
  '/stickers/width_122.webp',
  '/stickers/width_124 (1).webp',
  '/stickers/width_124.webp',
  '/stickers/width_132 (1).webp',
  '/stickers/width_132 (2).webp',
  '/stickers/width_132.webp',
  '/stickers/width_140.webp',
  '/stickers/width_142.webp',
  '/stickers/width_143 (1).webp',
  '/stickers/width_143.webp',
  '/stickers/width_155.webp',
  '/stickers/width_157.webp',
  '/stickers/width_162 (1).webp',
  '/stickers/width_162.webp',
  '/stickers/width_163.webp',
  '/stickers/width_164.webp',
  '/stickers/width_167.webp',
  '/stickers/width_169.webp',
  '/stickers/width_185.webp',
  '/stickers/width_188.webp',
  '/stickers/width_195.webp',
  '/stickers/width_199.webp',
  '/stickers/width_200 (1).webp',
  '/stickers/width_200 (2).webp',
  '/stickers/width_200 (3).webp',
  '/stickers/width_200 (4).webp',
  '/stickers/width_200 (5).webp',
  '/stickers/width_200.webp',
  '/stickers/width_96.webp',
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
