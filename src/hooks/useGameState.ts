import { useState, useEffect } from 'react';
import { Sticker, generateGrid } from '../constants';

const STORAGE_KEY = 'imita-el-sticker-state';

export function useGameState() {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [gameId, setGameId] = useState<string>('default');

  // Load from local storage on mount
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // Handle migration or just load
        setStickers(parsed);
        // Try to extract gameId from the first sticker if possible, or just generate a new one if needed
        // But for simplicity, we just load the stickers.
        // If we want to ensure unique keys on reload, we might need to store gameId too.
        // For now, let's just use a random one if we reset.
      } catch (e) {
        console.error("Failed to parse saved state", e);
        const newId = Date.now().toString();
        setGameId(newId);
        setStickers(generateGrid(newId));
      }
    } else {
      const newId = Date.now().toString();
      setGameId(newId);
      setStickers(generateGrid(newId));
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage whenever stickers change
  useEffect(() => {
    if (isLoaded && stickers.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stickers));
    }
  }, [stickers, isLoaded]);

  const revealSticker = (id: string) => {
    setStickers(prev => prev.map(s => 
      s.id === id ? { ...s, isRevealed: true } : s
    ));
  };

  const revealAll = () => {
    setStickers(prev => prev.map(s => ({ ...s, isRevealed: true })));
  };

  const resetGame = () => {
    const newId = Date.now().toString();
    setGameId(newId);
    const newGrid = generateGrid(newId);
    setStickers(newGrid);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newGrid));
  };

  return {
    stickers,
    revealSticker,
    revealAll,
    resetGame,
    isLoaded
  };
}
