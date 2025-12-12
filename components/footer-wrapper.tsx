import Script from 'next/script';
import { Footer } from './footer';
import { Contact } from './contact';

export function FooterWrapper() {
  return (
		<div className="relative w-full overflow-hidden">
			{/* Unicorn.studio Interactive Background - Behind everything */}
			<div
				data-us-project="5sNISsXD5O217vVPhTKD"
				className="absolute inset-0 z-0 w-full h-full"
				aria-label="Unicorn.studio interactive background container for Footer section"
			/>
			<Script
				id="unicorn-studio-footer-script"
				strategy="afterInteractive"
				dangerouslySetInnerHTML={{
					__html: `
            !function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.5.2/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();
          `,
				}}
			/>

			{/* Footer Content */}
			<div className="relative z-10 w-full">
				<Contact />
				<Footer />
			</div>
		</div>
	);
}

