import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FloatingContact } from '@/components/shared/FloatingContact';
import { ArrowRight, Award, Users, Target, Lightbulb, Globe, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ScrollReveal, 
  FloatingElement, 
  StaggerContainer, 
  StaggerItem,
  ScaleOnHover 
} from '@/components/animations/ScrollReveal';

const About = () => {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-hero-gradient relative">
        <motion.div 
          className="absolute inset-0 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <FloatingElement yOffset={20} duration={4} className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <FloatingElement yOffset={15} duration={5} className="absolute bottom-20 right-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        </motion.div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <motion.h1 
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              About <span className="text-primary">RESTK Solutions</span>
            </motion.h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              Africa's leading Intelligent Software Laboratory, pioneering Digital Transformation 
              through Research, Engineering, Science, Technology, and Knowledge.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* What RESTK Stands For */}
      <section className="section-padding bg-hero-gradient relative">
        <motion.div 
          className="absolute inset-0 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <FloatingElement yOffset={25} duration={6} className="absolute top-40 right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl" />
        </motion.div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
              The R.E.S.T.K. Difference
            </h2>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-5 gap-6">
            {[
              { letter: 'R', word: 'Research', icon: Target, desc: 'Data-driven discovery' },
              { letter: 'E', word: 'Engineering', icon: Rocket, desc: 'Precision solutions' },
              { letter: 'S', word: 'Science', icon: Lightbulb, desc: 'Innovation methodology' },
              { letter: 'T', word: 'Technology', icon: Globe, desc: 'Cutting-edge tools' },
              { letter: 'K', word: 'Knowledge', icon: Award, desc: 'Expertise applied' },
            ].map(({ letter, word, icon: Icon, desc }) => (
              <StaggerItem key={letter}>
                <ScaleOnHover>
                  <div className="glass-card p-6 text-center hover:bg-accent/30 transition-all h-full">
                    <motion.div 
                      className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="font-heading font-bold text-3xl text-primary">{letter}</span>
                    </motion.div>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{word}</h3>
                    <p className="font-body text-sm text-muted-foreground">{desc}</p>
                  </div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding relative">
        <FloatingElement yOffset={30} duration={7} className="absolute bottom-20 left-10 w-56 h-56 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8 text-center">
              Our Story
            </h2>
          </ScrollReveal>
          
          <div className="prose prose-lg prose-invert mx-auto font-body text-foreground/80 space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="text-lg leading-relaxed">
                RESTK Solutions was founded with a singular vision: to bridge the gap between 
                cutting-edge technology and real-world business impact in Africa and beyond. 
                We're not just another software company—we're a <strong className="text-primary">Digital Intelligence Lab</strong> that 
                transforms complex challenges into elegant, scalable solutions.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <p className="text-lg leading-relaxed">
                Our research-driven approach sets us apart. Every solution we engineer is backed by 
                deep data analysis, market research, and a commitment to measurable ROI. We don't 
                guess—we discover, validate, and execute with precision.
              </p>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <p className="text-lg leading-relaxed">
                Today, we serve enterprises across multiple continents, helping them achieve 
                <strong className="text-primary"> Digital Transformation</strong> through intelligent software, 
                AI-powered analytics, and strategic consulting.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <FloatingElement yOffset={20} duration={5} className="absolute top-10 left-1/4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
          <FloatingElement yOffset={25} duration={6} className="absolute bottom-10 right-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-2xl" />
        </motion.div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-12 text-center">
              Our Core Values
            </h2>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Lightbulb, title: 'Innovation with Purpose', desc: 'Every solution serves a strategic goal' },
              { icon: Target, title: 'Clarity through Craftsmanship', desc: 'Elegant code, clear outcomes' },
              { icon: Users, title: 'Collaboration over Competition', desc: 'We grow together with our clients' },
              { icon: Award, title: 'Excellence as Standard', desc: 'Quality is non-negotiable' },
            ].map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <ScaleOnHover>
                  <motion.div 
                    className="glass-card p-6 bg-secondary/30 h-full"
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="w-10 h-10 text-primary-foreground mb-4" />
                    </motion.div>
                    <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-2">{title}</h3>
                    <p className="font-body text-sm text-primary-foreground/80">{desc}</p>
                  </motion.div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={15} duration={4} className="absolute top-20 right-20 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
              Ready to Transform Your Business?
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-foreground/80 mb-8">
              Let's discuss how RESTK can engineer intelligent solutions for your unique challenges.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-glow"
              >
                Start Your Journey <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
      <FloatingContact />
    </main>
  );
};

export default About;
