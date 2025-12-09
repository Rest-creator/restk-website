import { 
  ArrowRight, 
  Check, 
  Target, 
  Lightbulb, 
  Shield, 
  Users, 
  TrendingUp, 
  Zap, 
  Award,
  Globe,
  BarChart3,
  Brain,
  Code
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ScrollReveal, 
  FloatingElement, 
  StaggerContainer, 
  StaggerItem,
  ScaleOnHover 
} from '@/components/animations/ScrollReveal';

const coreValues = [
  { icon: Lightbulb, label: 'Innovation with Purpose' },
  { icon: Zap, label: 'Intelligence in Action' },
  { icon: Target, label: 'Clarity through Craftsmanship' },
  { icon: Shield, label: 'Integrity in Every Byte' },
  { icon: Users, label: 'Collaboration over Competition' },
  { icon: TrendingUp, label: 'Growth through Learning' },
  { icon: Award, label: 'Excellence as Standard' },
  { icon: Globe, label: 'Empowerment through Technology' },
];

export const MarketingContent = () => {
  return (
    <section id="company-overview" className="bg-hero-gradient overflow-hidden">
      {/* Hero Headline Block */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <FloatingElement yOffset={30} duration={5} className="absolute top-20 left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
          <FloatingElement yOffset={25} duration={6} className="absolute bottom-20 right-10 w-56 h-56 bg-secondary/10 rounded-full blur-3xl" />
        </motion.div>
        
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-90" />
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <motion.h1 
              className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-primary-foreground mb-6 text-center leading-tight"
              initial={{ scale: 0.9 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              End Digital Chaos.<br />
              <span className="text-foreground/90">Engineer Intelligence.</span><br />
              Accelerate Growth.
            </motion.h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="font-body text-lg md:text-xl text-primary-foreground/90 text-center max-w-4xl mx-auto mb-10">
              Africa's Leading <strong>Intelligent Software Laboratory</strong>. We transform complex data and research 
              into clear, custom <strong>Full Stack Software Development</strong> solutions that deliver measurable <strong>Business Impact ROI</strong>.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <div className="flex justify-center">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-heading font-bold text-lg rounded-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl"
                >
                  START YOUR CLARITY AUDIT <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* The RESTK Difference */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={20} duration={7} className="absolute top-40 right-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
              The Difference is in the <span className="text-primary">R.E.S.T.K.</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              Research-Driven Software that Delivers Results
            </p>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-2 gap-8 mb-12">
            <StaggerItem>
              <ScaleOnHover>
                <motion.div 
                  className="glass-card p-8 hover:bg-accent/20 transition-colors h-full"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div 
                      className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="font-heading font-bold text-xl text-foreground">From Research to Revenue</h3>
                  </div>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    We don't just execute requirements. We integrate deep <strong className="text-foreground">Data Science</strong> and 
                    proprietary research to discover hidden inefficiencies and engineer solutions that 
                    guarantee a <strong className="text-primary">higher return on investment</strong>.
                  </p>
                </motion.div>
              </ScaleOnHover>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleOnHover>
                <motion.div 
                  className="glass-card p-8 hover:bg-accent/20 transition-colors h-full"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div 
                      className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Brain className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="font-heading font-bold text-xl text-foreground">The Intelligence Lab Model</h3>
                  </div>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    We operate as a Pan-African <strong className="text-foreground">Digital Transformation</strong> partner, 
                    providing the innovative capacity of an R&D lab for hire, focusing on 
                    <strong className="text-primary"> Scalable Operational Efficiency</strong> for SMEs and corporate enterprises.
                  </p>
                </motion.div>
              </ScaleOnHover>
            </StaggerItem>
          </StaggerContainer>

          {/* RESTK Acronym */}
          <ScrollReveal delay={0.2}>
            <StaggerContainer className="flex flex-wrap justify-center gap-4 md:gap-6">
              {['Research', 'Engineering', 'Science', 'Technology', 'Knowledge'].map((word) => (
                <StaggerItem key={word}>
                  <motion.div
                    className="glass-card px-6 py-4 bg-accent/30 hover:bg-accent/50 transition-colors cursor-default"
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <span className="font-heading font-bold text-2xl md:text-3xl text-primary">
                      {word.charAt(0)}
                    </span>
                    <span className="font-body text-lg md:text-xl text-foreground/80">
                      {word.slice(1)}
                    </span>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ScrollReveal>
        </div>
      </div>

      {/* Our Solutions - Maximizing ROI */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={25} duration={6} className="absolute bottom-40 left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
              Our Solutions: <span className="text-primary">Maximizing Your ROI</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              Integrated services designed to transform challenges into competitive advantages
            </p>
          </ScrollReveal>
          
          <StaggerContainer className="grid lg:grid-cols-3 gap-8">
            {/* Custom Software */}
            <StaggerItem>
              <ScaleOnHover>
                <motion.div 
                  className="glass-card p-8 border-t-4 border-t-primary h-full"
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate: 15 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Code className="w-10 h-10 text-primary" />
                    </motion.div>
                    <motion.span 
                      className="font-heading font-bold text-3xl text-primary"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: 'spring' }}
                    >
                      60%
                    </motion.span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                    Custom Intelligent Software
                  </h3>
                  <p className="font-body text-sm text-primary mb-4">Guaranteeing Efficiency</p>
                  <p className="font-body text-muted-foreground mb-6">
                    Our disciplined engineering ensures your systems move from siloed information to 
                    integrated clarity, leading directly to <strong className="text-foreground">reduced operational costs</strong>. 
                    We specialize in robust <strong className="text-primary">Enterprise Systems Integration</strong>.
                  </p>
                  <ul className="space-y-2">
                    {['Full Stack Development', 'System Integration', 'API Architecture', 'Cloud Solutions'].map((item, idx) => (
                      <motion.li 
                        key={item} 
                        className="flex items-center gap-2 font-body text-sm text-foreground/80"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <Check className="w-4 h-4 text-primary" /> {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </ScaleOnHover>
            </StaggerItem>

            {/* AI & Analytics */}
            <StaggerItem>
              <ScaleOnHover>
                <motion.div 
                  className="glass-card p-8 border-t-4 border-t-primary h-full"
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate: 15 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Brain className="w-10 h-10 text-primary" />
                    </motion.div>
                    <motion.span 
                      className="font-heading font-bold text-3xl text-primary"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, type: 'spring' }}
                    >
                      25%
                    </motion.span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                    AI & Data Analytics
                  </h3>
                  <p className="font-body text-sm text-primary mb-4">Predictive Insight, Not Guesswork</p>
                  <p className="font-body text-muted-foreground mb-6">
                    We make your <strong className="text-foreground">Big Data</strong> work for you. Utilizing advanced 
                    <strong className="text-primary"> AI and Data Analytics</strong>, we empower organizations to forecast growth, 
                    identify trends, and increase revenue.
                  </p>
                  <ul className="space-y-2">
                    {['Machine Learning', 'Predictive Analytics', 'Business Intelligence', 'Data Engineering'].map((item, idx) => (
                      <motion.li 
                        key={item} 
                        className="flex items-center gap-2 font-body text-sm text-foreground/80"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <Check className="w-4 h-4 text-primary" /> {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </ScaleOnHover>
            </StaggerItem>

            {/* Strategic Partnership */}
            <StaggerItem>
              <ScaleOnHover>
                <motion.div 
                  className="glass-card p-8 border-t-4 border-t-primary h-full"
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      whileHover={{ rotate: 15 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Users className="w-10 h-10 text-primary" />
                    </motion.div>
                    <motion.span 
                      className="font-heading font-bold text-3xl text-primary"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, type: 'spring' }}
                    >
                      15%
                    </motion.span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-foreground mb-2">
                    Strategic Partnership
                  </h3>
                  <p className="font-body text-sm text-primary mb-4">Sustained Value</p>
                  <p className="font-body text-muted-foreground mb-6">
                    Beyond initial deployment, our retainer services, research, and consulting ensure 
                    <strong className="text-foreground"> long-term stability</strong> and continuous innovation, protecting your 
                    technology investment and driving <strong className="text-primary">sustained growth</strong>.
                  </p>
                  <ul className="space-y-2">
                    {['Ongoing Support', 'R&D Consulting', 'Performance Optimization', 'Tech Advisory'].map((item, idx) => (
                      <motion.li 
                        key={item} 
                        className="flex items-center gap-2 font-body text-sm text-foreground/80"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <Check className="w-4 h-4 text-primary" /> {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </ScaleOnHover>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>

      {/* Core Values */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={20} duration={5} className="absolute top-20 left-20 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
              Built on <span className="text-primary">Strong Values</span>
            </h2>
          </ScrollReveal>
          
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {coreValues.map(({ icon: Icon, label }) => (
              <StaggerItem key={label}>
                <ScaleOnHover>
                  <motion.div
                    className="glass-card p-4 md:p-6 bg-accent/20 text-center hover:bg-accent/40 transition-colors h-full"
                    whileHover={{ y: -5 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.2 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                    </motion.div>
                    <p className="font-body text-sm md:text-base text-foreground/90">{label}</p>
                  </motion.div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Digital Transformation Vision */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={25} duration={6} className="absolute top-10 right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        <FloatingElement yOffset={20} duration={7} className="absolute bottom-20 left-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-6 text-center">
              Pioneering <span className="text-secondary-foreground">Digital Transformation</span> in Africa
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-primary-foreground/90 text-center max-w-3xl mx-auto mb-12">
              Our vision: To be Africa's leading Full Stack <strong>Intelligent Software Laboratory</strong>, 
              delivering <strong>Harare-based tech solutions</strong> that compete on the global stage.
            </p>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'Engineering Sovereignty', desc: 'Creating equitable access to innovation, empowering emerging markets to build their own technological future.' },
              { icon: Globe, title: 'Knowledge Democratization', desc: 'Making advanced R&D and intelligent solutions accessible to underserved research communities worldwide.' },
              { icon: TrendingUp, title: 'Digital-First Operations', desc: 'Enabling sustainable, efficient business practices through intelligent technology adoption.' },
            ].map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <ScaleOnHover>
                  <motion.div 
                    className="glass-card p-6 bg-secondary/30 h-full"
                    whileHover={{ y: -5 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.1 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="w-10 h-10 text-primary-foreground mb-4" />
                    </motion.div>
                    <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-3">
                      {title}
                    </h3>
                    <p className="font-body text-primary-foreground/80 text-sm">
                      {desc}
                    </p>
                  </motion.div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Final CTA */}
      <div className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={15} duration={4} className="absolute top-20 left-20 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
              Ready to <span className="text-primary">Transform</span> Your Business?
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-muted-foreground mb-8">
              Join the growing list of enterprises achieving digital excellence with RESTK Solutions.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-bold rounded-lg hover:bg-primary/90 transition-all shadow-glow"
                >
                  START YOUR CLARITY AUDIT <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-heading font-semibold rounded-lg hover:bg-primary/10 transition-colors"
                >
                  Explore Our Services
                </Link>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Footer */}
      <footer className="section-padding border-t border-border/30 bg-hero-gradient">
        <div className="max-w-6xl mx-auto text-center">
          <ScrollReveal>
            <p className="font-heading text-xl text-foreground mb-2">RESTK Solutions Pvt Ltd</p>
            <p className="font-body text-sm text-primary mb-4">Clarity. Intelligence. Growth.</p>
            <p className="text-muted-foreground font-body text-sm">
              © {new Date().getFullYear()} RESTK Solutions. All rights reserved.
            </p>
          </ScrollReveal>
        </div>
      </footer>
    </section>
  );
};
