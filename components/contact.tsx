'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { ContactSheet } from './contact-sheet';
import { useContactSheet } from './contact-sheet-context';

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { open, setOpen } = useContactSheet();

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

  return (
    <section ref={sectionRef} id="contact" className="w-full py-24 px-4 md:px-6 lg:px-8 overflow-hidden">
      <div ref={contentRef} className="container mx-auto text-center">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of companies that trust UpdateSet for their technology consulting needs.
        </p>
        <div className="flex justify-center">
          <Button
            size="lg"
            className="text-base font-medium px-8 h-12 rounded-md shadow-sm bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => setOpen(true)}
          >
            Contact
          </Button>
        </div>
      </div>
    </section>
  );
}

