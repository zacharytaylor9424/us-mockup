'use client';

import { Loading } from '@/components/loading';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { AboutServicesWrapper } from '@/components/about-services-wrapper';
import { Partners } from '@/components/partners';
import { FooterWrapper } from '@/components/footer-wrapper';
import { Separator } from '@/components/ui/separator';
import { ContactSheet } from '@/components/contact-sheet';
import { useContactSheet } from '@/components/contact-sheet-context';

function ContactSheetWrapper() {
  const { open, setOpen } = useContactSheet();
  return <ContactSheet open={open} onOpenChange={setOpen} />;
}

export default function Home() {
  return (
		<div className="min-h-screen w-full">
			<Loading />
			<Header />
			<Hero />
			<AboutServicesWrapper />
			<Separator />
			<Partners />
			<Separator />
			<FooterWrapper />
			<ContactSheetWrapper />
		</div>
	);
}
