'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';
import { Marquee, MarqueeContent, MarqueeItem } from '@/components/ui/marquee';

export function Partners() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              contentRef.current,
              {
                opacity: 0,
                y: 100,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  const partners = [
    {
      name: 'ServiceNow',
      role: 'Official Partner',
    },
    {
      name: 'DocuSign',
      role: 'Certified Integrator',
    },
    {
      name: 'Axonius',
      role: 'Authorized Reseller',
    },
  ];

  return (
    <section ref={sectionRef} id="partners" className="w-full py-24 px-4 md:px-6 lg:px-8 bg-muted/30 overflow-hidden">
      <div ref={contentRef} className="container mx-auto">
        <div className="mb-16 text-center">
          <Badge variant="secondary" className="mb-4 text-base px-4 py-1.5">
            Partners
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Powered by Industry Leaders
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We partner with the best technology platforms to deliver exceptional results
          </p>
        </div>
        <Marquee className="w-full">
          <MarqueeContent>
            {partners.map((partner, index) => (
              <MarqueeItem key={index} className="flex h-24 w-48 min-w-[12rem] sm:h-28 sm:w-56 sm:min-w-[14rem] md:h-32 md:w-64 md:min-w-[16rem] lg:h-36 lg:w-72 lg:min-w-[18rem] items-center justify-center rounded-lg border bg-background shadow-sm mx-3 sm:mx-4">
                <div className="text-center px-4">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">{partner.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">{partner.role}</p>
                </div>
              </MarqueeItem>
            ))}
          </MarqueeContent>
        </Marquee>
      </div>
    </section>
  );
}

