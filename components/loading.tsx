'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export function Loading() {
  const loadingRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set initial state to 0% immediately
    if (progressBarRef.current) {
      // Use requestAnimationFrame to ensure it happens before paint
      requestAnimationFrame(() => {
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { width: '0%' });
          
          // Animate loading bar from 0 to 100%
          gsap.to(progressBarRef.current, {
            width: '100%',
            duration: 2,
            ease: 'power2.out',
          });
        }
      });
    }

    // Wait for page to be fully loaded
    const handleLoad = () => {
      if (loadingRef.current) {
        gsap.to(loadingRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
          onComplete: () => {
            setIsLoading(false);
          },
        });
      }
    };

    // Check if page is already loaded
    if (document.readyState === 'complete') {
      // Small delay to ensure smooth animation
      setTimeout(handleLoad, 300);
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={loadingRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="text-center">
        <div className="mb-4 text-4xl font-bold text-primary">UpdateSet</div>
        <div className="h-1 w-32 bg-primary/20 rounded-full overflow-hidden mx-auto">
          <div 
            ref={progressBarRef}
            className="h-full bg-primary rounded-full"
            style={{ width: '0%' }}
          />
        </div>
      </div>
    </div>
  );
}

