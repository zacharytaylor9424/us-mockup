'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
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

  const stats = [
    {
      value: '500+',
      title: 'Projects Delivered',
      description: 'Successfully completed projects across various industries',
    },
    {
      value: '98%',
      title: 'Client Satisfaction',
      description: 'Our clients consistently rate us as exceptional partners',
    },
    {
      value: '24/7',
      title: 'Support Available',
      description: 'Round-the-clock assistance when you need it most',
    },
    {
      value: '10+',
      title: 'Years Experience',
      description: 'Deep expertise in enterprise technology solutions',
    },
  ];

  return (
		<section ref={sectionRef} id="about" className="w-full py-24 px-4 md:px-6 lg:px-8 overflow-hidden">
			<div ref={contentRef} className="container mx-auto">
				<div className="mb-16 text-center">
					<Badge variant="secondary" className="mb-4 text-base px-4 py-1.5">
						About
					</Badge>
					<h2 className="text-4xl font-bold tracking-tight md:text-5xl">Why Choose UpdateSet?</h2>
					<p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
						We deliver intelligent analytics and consulting services that transform how you work
					</p>
				</div>
				<Card className="w-full">
					<CardContent className="p-8 md:p-12">
						<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
							{stats.map((stat, index) => (
								<div key={index} className="text-center">
									<div className="mb-4 text-4xl font-bold text-primary">{stat.value}</div>
									<h3 className="mb-2 text-lg font-semibold">{stat.title}</h3>
									<p className="text-sm text-muted-foreground">{stat.description}</p>
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>
		</section>
	);
}

