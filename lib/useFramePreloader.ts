'use client';

import { useEffect, useState } from 'react';

export function useFramePreloader(frameCount: number, folder: string = '/frames') {
  const [loaded, setLoaded] = useState(0);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    
    // Preload first 60 frames eagerly
    const eagerCount = Math.min(60, frameCount);
    const idleCount = frameCount - eagerCount;

    const loadFrame = (index: number) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        const paddedIndex = index.toString().padStart(3, '0');
        img.src = `${folder}/ezgif-frame-${paddedIndex}.jpg`;
        img.onload = () => resolve(img);
        img.onerror = reject;
      });
    };

    const loadEager = async () => {
      for (let i = 1; i <= eagerCount; i++) {
        if (!isMounted) break;
        try {
          const img = await loadFrame(i);
          loadedImages.push(img);
          setLoaded(loadedImages.length);
        } catch (e) {
          // console.error(`Failed to load frame ${i}`);
        }
      }
      if (isMounted) setImages([...loadedImages]);
      
      // Load the rest idle
      if (idleCount > 0 && isMounted) {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(() => loadIdle(eagerCount + 1));
        } else {
          setTimeout(() => loadIdle(eagerCount + 1), 100);
        }
      }
    };

    const loadIdle = async (startIndex: number) => {
      for (let i = startIndex; i <= frameCount; i++) {
        if (!isMounted) break;
        try {
          const img = await loadFrame(i);
          loadedImages.push(img);
          setLoaded(loadedImages.length);
        } catch (e) {
          // Silent catch for idle frames
        }
      }
      if (isMounted) setImages([...loadedImages]);
    };

    loadEager();

    return () => {
      isMounted = false;
    };
  }, [frameCount, folder]);

  return { loaded, images, progress: loaded / frameCount };
}
