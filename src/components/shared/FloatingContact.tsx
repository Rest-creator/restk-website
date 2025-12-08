import { useState } from 'react';
import { MessageCircle, X, Mail, Instagram } from 'lucide-react';

export const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    { 
      icon: MessageCircle, 
      href: 'https://wa.me/263774095586', 
      label: 'WhatsApp',
      color: 'bg-green-600 hover:bg-green-700'
    },
    { 
      icon: Instagram, 
      href: 'https://www.instagram.com/restk_solutions?igsh=NGh5dHpweGFxb2xq', 
      label: 'Instagram',
      color: 'bg-pink-600 hover:bg-pink-700'
    },
    { 
      icon: Mail, 
      href: 'mailto:restk.solutions@gmail.com', 
      label: 'Email',
      color: 'bg-primary hover:bg-primary/90'
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-3">
      {/* Contact Options */}
      {isOpen && contacts.map(({ icon: Icon, href, label, color }, index) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
          className={`w-12 h-12 rounded-full ${color} flex items-center justify-center 
            shadow-lg hover:scale-110 transition-all duration-300 animate-scale-in`}
          style={{ animationDelay: `${index * 0.1}s` }}
          aria-label={label}
        >
          <Icon className="w-5 h-5 text-white" />
        </a>
      ))}
      
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full bg-primary flex items-center justify-center 
          shadow-lg hover:scale-110 transition-all duration-300 
          ${isOpen ? 'rotate-90' : 'animate-pulse'}`}
        aria-label="Contact options"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        )}
      </button>
    </div>
  );
};
