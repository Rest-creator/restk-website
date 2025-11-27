import { Scene } from '../three/Scene';
import { TextReveal } from './TextReveal';
import { ChevronDown } from 'lucide-react';
import restkLogo from '@/assets/restk-logo.jpg';

export const HeroSection = () => {
  const scrollToContent = () => {
    const element = document.getElementById('company-overview');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-hero-gradient">
      {/* 3D Canvas */}
      <Scene />
      
      {/* Overlay gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80 pointer-events-none z-10" />
      
      {/* Header with Logo */}
      <header className="absolute top-0 left-0 right-0 z-30 p-6 md:p-8">
        <div className="flex items-center gap-4">
          <img 
            src={restkLogo} 
            alt="RESTK Solutions Logo" 
            className="h-12 md:h-16 w-auto object-contain rounded-lg shadow-glow"
          />
        </div>
      </header>
      
      {/* Main Hero Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        <div className="text-center px-6">
          {/* Company Name with Text Reveal */}
          <h1 className="font-heading font-bold text-5xl md:text-7xl lg:text-8xl text-foreground mb-4 tracking-tight drop-shadow-2xl">
            <TextReveal text="RESTK Solutions" delay={1500} />
          </h1>
          
          <p className="font-heading text-xl md:text-2xl lg:text-3xl text-primary font-semibold mb-8 drop-shadow-lg">
            <TextReveal text="Pvt Ltd" delay={3000} />
          </p>
          
          {/* Tagline */}
          <div className="max-w-2xl mx-auto pointer-events-none">
            <p className="text-foreground text-lg md:text-xl font-body animate-fade-up drop-shadow-lg" style={{ animationDelay: '4s', animationFillMode: 'both' }}>
              <span className="font-bold">Clarity.</span>{' '}
              <span className="text-primary font-bold">Intelligence.</span>{' '}
              <span className="font-bold">Growth.</span>
            </p>
            <p className="text-foreground/80 text-sm md:text-base mt-4 font-body animate-fade-up drop-shadow-md" style={{ animationDelay: '4.5s', animationFillMode: 'both' }}>
              Africa's Leading Full Stack Intelligent Software Laboratory
            </p>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 text-foreground/70 hover:text-primary transition-colors cursor-pointer animate-scroll-indicator"
        aria-label="Scroll to content"
      >
        <ChevronDown className="w-10 h-10" />
      </button>
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-accent/30 rounded-full blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: '1s' }} />
    </section>
  );
};
