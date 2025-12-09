import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FloatingContact } from '@/components/shared/FloatingContact';
import { 
  ArrowRight, 
  Code, 
  Brain, 
  Database, 
  Shield, 
  Cloud, 
  Zap,
  CheckCircle,
  BarChart3,
  Settings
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

const services = [
  {
    icon: Code,
    title: 'Custom Intelligent Software',
    subtitle: 'Full Stack Development',
    description: 'Enterprise-grade software solutions engineered for scalability, performance, and measurable business impact.',
    features: [
      'Enterprise Systems Integration',
      'Custom Web & Mobile Applications',
      'API Development & Integration',
      'Legacy System Modernization',
    ],
    revenue: '60%',
  },
  {
    icon: Brain,
    title: 'AI & Data Analytics',
    subtitle: 'Predictive Intelligence',
    description: 'Transform raw data into actionable insights with our advanced AI and Big Data Analytics solutions.',
    features: [
      'Machine Learning Models',
      'Predictive Analytics',
      'Business Intelligence Dashboards',
      'Data Pipeline Engineering',
    ],
    revenue: '25%',
  },
  {
    icon: Settings,
    title: 'Strategic Partnership',
    subtitle: 'Ongoing Excellence',
    description: 'Long-term support, maintenance, and continuous innovation to protect your technology investment.',
    features: [
      'Retainer Services',
      'Research & Consulting',
      '24/7 Technical Support',
      'Performance Optimization',
    ],
    revenue: '15%',
  },
];

const additionalServices = [
  { icon: Database, title: 'Database Architecture', desc: 'Scalable, secure data solutions' },
  { icon: Cloud, title: 'Cloud Infrastructure', desc: 'AWS, Azure, GCP expertise' },
  { icon: Shield, title: 'Cybersecurity', desc: 'Enterprise-grade protection' },
  { icon: Zap, title: 'Performance Optimization', desc: 'Speed & efficiency gains' },
  { icon: BarChart3, title: 'Business Intelligence', desc: 'Data-driven decisions' },
];

const Services = () => {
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
          <FloatingElement yOffset={20} duration={4} className="absolute top-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <FloatingElement yOffset={15} duration={5} className="absolute bottom-20 left-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        </motion.div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <motion.h1 
              className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our <span className="text-primary">Services</span>
            </motion.h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-8">
              Comprehensive Full Stack Software Development and AI solutions 
              engineered for measurable Business Impact ROI.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-glow"
              >
                Request a Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding relative">
        <FloatingElement yOffset={25} duration={6} className="absolute bottom-40 right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
              Core Service Areas
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              From research to revenue, our integrated approach delivers scalable operational efficiency
            </p>
          </ScrollReveal>
          
          <StaggerContainer className="grid lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, subtitle, description, features, revenue }) => (
              <StaggerItem key={title}>
                <ScaleOnHover>
                  <motion.div 
                    className="glass-card p-8 hover:bg-accent/20 transition-all group h-full"
                    whileHover={{ y: -10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <motion.div 
                        className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-7 h-7 text-primary" />
                      </motion.div>
                      <motion.span 
                        className="font-heading font-bold text-2xl text-primary"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, type: 'spring' }}
                      >
                        {revenue}
                      </motion.span>
                    </div>
                    
                    <h3 className="font-heading font-bold text-xl text-foreground mb-1">{title}</h3>
                    <p className="font-body text-sm text-primary mb-4">{subtitle}</p>
                    <p className="font-body text-muted-foreground mb-6">{description}</p>
                    
                    <ul className="space-y-3">
                      {features.map((feature, idx) => (
                        <motion.li 
                          key={feature} 
                          className="flex items-center gap-3 font-body text-sm text-foreground/80"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={20} duration={5} className="absolute top-20 left-10 w-36 h-36 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
              Specialized Capabilities
            </h2>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {additionalServices.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <ScaleOnHover>
                  <motion.div 
                    className="glass-card p-6 text-center hover:bg-accent/30 transition-all h-full"
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <motion.div
                      whileHover={{ rotate: 15, scale: 1.2 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
                    </motion.div>
                    <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
                    <p className="font-body text-xs text-muted-foreground">{desc}</p>
                  </motion.div>
                </ScaleOnHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding relative">
        <FloatingElement yOffset={30} duration={7} className="absolute bottom-20 right-20 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
              Our Process
            </h2>
          </ScrollReveal>
          
          <StaggerContainer className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discover', desc: 'Deep research into your challenges and opportunities' },
              { step: '02', title: 'Design', desc: 'Architect solutions aligned with your goals' },
              { step: '03', title: 'Develop', desc: 'Build with precision and quality at every step' },
              { step: '04', title: 'Deliver', desc: 'Deploy, optimize, and measure impact' },
            ].map(({ step, title, desc }, index) => (
              <StaggerItem key={step}>
                <motion.div 
                  className="text-center"
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                  >
                    <span className="font-heading font-bold text-xl text-primary-foreground">{step}</span>
                  </motion.div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{title}</h3>
                  <p className="font-body text-sm text-muted-foreground">{desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <FloatingElement yOffset={15} duration={4} className="absolute top-10 left-1/4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
        <FloatingElement yOffset={20} duration={5} className="absolute bottom-10 right-1/4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-6">
              Let's Build Something Intelligent Together
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-primary-foreground/80 mb-8">
              Schedule a consultation to discuss your project requirements and discover 
              how RESTK can accelerate your digital transformation.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 transition-all"
              >
                Start Your Clarity Audit <ArrowRight className="w-5 h-5" />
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

export default Services;
