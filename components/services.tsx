'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || !cardsRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate the header content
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

            // Animate the cards with stagger
            const cards = cardsRef.current?.querySelectorAll('.service-card');
            if (cards) {
              gsap.fromTo(
                cards,
                {
                  opacity: 0,
                  y: 100,
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  ease: 'power3.out',
                  stagger: 0.1,
                  delay: 0.3,
                }
              );
            }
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

  const services = [
    {
      title: 'ServiceNow Integration',
      description: 'Streamline your workflows with expert ServiceNow implementation and optimization',
      details: 'Transform your IT operations with our comprehensive ServiceNow consulting services.',
    },
    {
      title: 'DocuSign Automation',
      description: 'Accelerate document workflows with intelligent DocuSign integration solutions',
      details: 'Reduce processing time and improve compliance with automated document management.',
    },
    {
      title: 'Axonius Security',
      description: 'Enhance your cybersecurity posture with Axonius asset management and visibility',
      details: 'Gain complete visibility and control over your IT infrastructure and security assets.',
    },
    {
      title: 'Intelligent Analytics',
      description: 'Unlock insights from your data with advanced analytics and reporting solutions',
      details: 'Make data-driven decisions with our comprehensive analytics platform.',
    },
    {
      title: 'Custom Development',
      description: 'Build tailored solutions that integrate seamlessly with your existing systems',
      details: 'Our expert developers create custom solutions designed for your unique needs.',
    },
    {
      title: '24/7 Support',
      description: 'Get round-the-clock assistance from our dedicated support team',
      details: 'We\'re here when you need us with comprehensive support and maintenance services.',
    },
  ];

  return (
    <section ref={sectionRef} id="services" className="w-full py-24 px-4 md:px-6 lg:px-8 overflow-hidden">
      <div className="container mx-auto">
        <div ref={contentRef} className="mb-16 text-center">
          <Badge variant="secondary" className="mb-4 text-base px-4 py-1.5">
            Our Services
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Powerful Solutions for Your Business
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We deliver intelligent analytics and consulting services that transform how you work
          </p>
        </div>
        <div ref={cardsRef} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card key={index} className="service-card">
              <CardHeader>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {service.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

