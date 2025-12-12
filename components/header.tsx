import { Navbar } from './navbar';

export function Header() {
  return (
    <Navbar
      navigationLinks={[
        { href: '#', label: 'Home', active: true },
        { href: '#about', label: 'About' },
        { href: '#services', label: 'Services' },
        { href: '#partners', label: 'Partners' },
        { href: '#contact', label: 'Contact' },
      ]}
      loginText="Contact"
      loginHref="#contact"
      ctaText="Contact"
      ctaHref="#contact"
    />
  );
}

