import { Dumbbell, MapPin, Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { 
    icon: ({className}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>, 
    href: 'https://instagram.com/shreeji.fitness', 
    label: 'Instagram' 
  },
  { 
    icon: ({className}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>, 
    href: 'https://facebook.com', 
    label: 'Facebook' 
  },
  { 
    icon: ({className}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>, 
    href: 'https://youtube.com', 
    label: 'YouTube' 
  },
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-primary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:pr-8">
            <a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center p-1 shadow-lg shadow-accent/20">
                <img src="/images/logo.webp" alt="Shreeji Fitness Logo" className="w-full rounded-full h-full object-center scale-120 overflow-hidden" />
              </div>
              <span className="text-2xl font-outfit font-black tracking-wider text-text-primary group-hover:text-accent transition-colors duration-300 uppercase whitespace-nowrap">
                Shreeji Fitness
              </span>
            </a>
            <p className="text-sm text-text-muted font-inter leading-relaxed mb-6">
              Naranpar&apos;s premier fitness destination. Established 2025. Your Fitness. Our Priority.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-accent/20 hover:border-accent/30 transition-all duration-300"
                  aria-label={s.label}>
                  <s.icon className="w-4 h-4 text-text-muted hover:text-accent" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => handleClick(e, link.href)}
                    className="text-sm text-text-muted font-inter hover:text-accent transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Programs</h4>
            <ul className="space-y-3">
              {['Weight Training', 'Cardio Zone', 'CrossFit', 'Calisthenics', 'Personal Training', 'Group Fitness'].map((p) => (
                <li key={p}>
                  <span className="text-sm text-text-muted font-inter">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-outfit font-bold text-text-primary uppercase tracking-wider mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <p className="text-sm text-text-muted font-inter">Nr. Gelkeswar Mahadev Temple, Naranpar Pasayati, Bhuj – 370427</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <p className="text-sm text-text-muted font-inter">+91 90231 90794</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <p className="text-sm text-text-muted font-inter">info@shreejifitness.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-subtle font-inter">
            © {new Date().getFullYear()} Shreeji Fitness. All Rights Reserved.
          </p>
          <p className="text-xs text-text-subtle font-inter flex items-center gap-1">
            Made with <span className="text-accent">💪</span> in Bhuj, Kutch
          </p>
        </div>
      </div>
    </footer>
  );
}
