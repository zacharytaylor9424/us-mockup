import Script from 'next/script';
import { About } from './about';
import { Services } from './services';

export function AboutServicesWrapper() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Unicorn.studio Interactive Background - Behind everything */}
      <div 
        data-us-project="vmYNaUGJGU2jLtpFDpTe" 
        className="absolute inset-0 z-0 w-full h-full"
        aria-label="Unicorn.studio interactive background container for About and Services sections"
      />
      <Script
        id="unicorn-studio-about-services-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.5.2/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();
          `,
        }}
      />
      
      {/* Content Sections */}
      <div className="relative z-10 w-full">
        <About />
        <Services />
      </div>
    </div>
  );
}

