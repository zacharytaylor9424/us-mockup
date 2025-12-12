'use client';

import React, { useEffect, useRef } from 'react';
import Script from 'next/script';
import { gsap } from 'gsap';

const words = [
  { text: 'UNLOCK', color: 'text-white', lineBreak: false, addSpace: true },
  { text: 'YOUR', color: 'text-white', lineBreak: true, addSpace: false },
  { text: 'POTENTIAL', color: 'text-white', lineBreak: true, addSpace: false },
  { text: 'WITH', color: 'text-white', lineBreak: true, addSpace: false },
  { text: 'UPDATESET', color: 'text-[var(--primary)]', lineBreak: false, addSpace: false },
];

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll('.char');
    
    gsap.set(chars, { y: 100, opacity: 0 });
    
    gsap.to(chars, {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.03,
    });
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Unicorn.studio Interactive Background - Behind everything */}
      <div 
        data-us-project="mHMzojbyBq03tPZnipdz" 
        className="absolute inset-0 z-0 w-full h-full"
        aria-label="Unicorn.studio interactive background container"
      />
      <Script
        id="unicorn-studio-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.5.2/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();
          `,
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 h-full w-full">
        <div className="container mx-auto h-full px-4 md:px-6 lg:px-8">
          <div className="flex h-full items-end pb-16 md:pb-20 lg:pb-24">
            <div className="w-full max-w-4xl">
              {/* <h1 
                ref={headlineRef}
                className="text-5xl font-bold leading-none tracking-tight md:text-6xl lg:text-7xl xl:text-8xl"
              >
                {words.map((word, wordIndex) => (
                  <React.Fragment key={wordIndex}>
                    <div className="inline-block overflow-hidden">
                      {word.text.split('').map((char, charIndex) => (
                        <span
                          key={charIndex}
                          className={`char inline-block ${word.color}`}
                        >
                          {char === ' ' ? '\u00A0' : char}
                        </span>
                      ))}
                    </div>
                    {word.addSpace && (
                      <span className="char inline-block text-white" style={{ width: '0.25em' }}>
                        {'\u00A0'}
                      </span>
                    )}
                    {word.lineBreak && <br />}
                  </React.Fragment>
                ))}
              </h1> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

