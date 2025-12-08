import { Mail, Instagram, MessageCircle } from 'lucide-react';

export const Footer = () => {
  const socialLinks = [
    { 
      icon: MessageCircle, 
      href: 'https://wa.me/263774095586', 
      label: 'WhatsApp',
      hoverColor: 'hover:bg-green-600'
    },
    { 
      icon: Instagram, 
      href: 'https://www.instagram.com/restk_solutions?igsh=NGh5dHpweGFxb2xq', 
      label: 'Instagram',
      hoverColor: 'hover:bg-pink-600'
    },
    { 
      icon: Mail, 
      href: 'mailto:restk.solutions@gmail.com', 
      label: 'Email',
      hoverColor: 'hover:bg-primary'
    },
  ];

  return (
    <footer className="py-12 px-6 bg-secondary border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left animate-fade-in">
            <h3 className="font-heading font-bold text-xl text-foreground mb-2">RESTK Solutions</h3>
            <p className="font-body text-sm text-muted-foreground">
              Clarity. Intelligence. Growth.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {socialLinks.map(({ icon: Icon, href, label, hoverColor }, index) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center 
                  ${hoverColor} hover:scale-110 transition-all duration-300 group
                  animate-fade-in`}
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-body text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
            © {new Date().getFullYear()} RESTK Solutions Pvt Ltd
          </p>
        </div>
      </div>
    </footer>
  );
};
