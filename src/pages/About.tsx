import { Navigation } from '@/components/navigation/Navigation';
import { ArrowRight, Award, Users, Target, Lightbulb, Globe, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-hero-gradient">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-scale-in">
            About <span className="text-primary">RESTK Solutions</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            Africa's leading Intelligent Software Laboratory, pioneering Digital Transformation 
            through Research, Engineering, Science, Technology, and Knowledge.
          </p>
        </div>
      </section>

      {/* What RESTK Stands For */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
            The R.E.S.T.K. Difference
          </h2>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { letter: 'R', word: 'Research', icon: Target, desc: 'Data-driven discovery' },
              { letter: 'E', word: 'Engineering', icon: Rocket, desc: 'Precision solutions' },
              { letter: 'S', word: 'Science', icon: Lightbulb, desc: 'Innovation methodology' },
              { letter: 'T', word: 'Technology', icon: Globe, desc: 'Cutting-edge tools' },
              { letter: 'K', word: 'Knowledge', icon: Award, desc: 'Expertise applied' },
            ].map(({ letter, word, icon: Icon, desc }, index) => (
              <div 
                key={letter} 
                className="glass-card p-6 text-center hover:bg-accent/30 transition-all hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/40 transition-colors">
                  <span className="font-heading font-bold text-3xl text-primary">{letter}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{word}</h3>
                <p className="font-body text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg prose-invert mx-auto font-body text-foreground/80">
            <p className="text-lg leading-relaxed mb-6 animate-fade-in">
              RESTK Solutions was founded with a singular vision: to bridge the gap between 
              cutting-edge technology and real-world business impact in Africa and beyond. 
              We're not just another software company—we're a <strong className="text-primary">Digital Intelligence Lab</strong> that 
              transforms complex challenges into elegant, scalable solutions.
            </p>
            <p className="text-lg leading-relaxed mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Our research-driven approach sets us apart. Every solution we engineer is backed by 
              deep data analysis, market research, and a commitment to measurable ROI. We don't 
              guess—we discover, validate, and execute with precision.
            </p>
            <p className="text-lg leading-relaxed animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Today, we serve enterprises across multiple continents, helping them achieve 
              <strong className="text-primary"> Digital Transformation</strong> through intelligent software, 
              AI-powered analytics, and strategic consulting.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-primary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lightbulb, title: 'Innovation with Purpose', desc: 'Every solution serves a strategic goal' },
              { icon: Target, title: 'Clarity through Craftsmanship', desc: 'Elegant code, clear outcomes' },
              { icon: Users, title: 'Collaboration over Competition', desc: 'We grow together with our clients' },
              { icon: Award, title: 'Excellence as Standard', desc: 'Quality is non-negotiable' },
            ].map(({ icon: Icon, title, desc }, index) => (
              <div 
                key={title} 
                className="glass-card p-6 bg-secondary/30 hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <Icon className="w-10 h-10 text-primary-foreground mb-4" />
                <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-primary-foreground/80">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-hero-gradient">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="font-body text-lg text-foreground/80 mb-8">
            Let's discuss how RESTK can engineer intelligent solutions for your unique challenges.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg hover:bg-primary/90 hover:scale-105 transition-all shadow-glow"
          >
            Start Your Journey <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-secondary border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-body text-sm text-muted-foreground">
            © {new Date().getFullYear()} RESTK Solutions Pvt Ltd. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default About;
