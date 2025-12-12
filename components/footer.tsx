import { Separator } from '@/components/ui/separator';

export function Footer() {
  return (
    <footer className="w-full border-t bg-transparent">
      <Separator />
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">UpdateSet</h3>
            <p className="text-sm text-muted-foreground">
              Intelligent analytics and consulting services for modern businesses.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground transition-colors">ServiceNow Integration</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">DocuSign Automation</a></li>
              <li><a href="#services" className="hover:text-foreground transition-colors">Axonius Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <li><a href="#partners" className="hover:text-foreground transition-colors">Partners</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#contact" className="hover:text-foreground transition-colors">Get in Touch</a></li>
              <li><a href="#contact" className="hover:text-foreground transition-colors">Schedule Demo</a></li>
            </ul>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} UpdateSet. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

