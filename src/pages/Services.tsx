import { Navigation } from '@/components/navigation/Navigation';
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
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-hero-gradient">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 animate-scale-in">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto mb-8">
            Comprehensive Full Stack Software Development and AI solutions 
            engineered for measurable Business Impact ROI.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-lg hover:bg-primary/90 hover:scale-105 transition-all shadow-glow"
          >
            Request a Quote <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
            Core Service Areas
          </h2>
          <p className="font-body text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            From research to revenue, our integrated approach delivers scalable operational efficiency
          </p>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, subtitle, description, features, revenue }, index) => (
              <div 
                key={title} 
                className="glass-card p-8 hover:bg-accent/20 transition-all group hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-all group-hover:scale-110">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="font-heading font-bold text-2xl text-primary">{revenue}</span>
                </div>
                
                <h3 className="font-heading font-bold text-xl text-foreground mb-1">{title}</h3>
                <p className="font-body text-sm text-primary mb-4">{subtitle}</p>
                <p className="font-body text-muted-foreground mb-6">{description}</p>
                
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 font-body text-sm text-foreground/80">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
            Specialized Capabilities
          </h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {additionalServices.map(({ icon: Icon, title, desc }, index) => (
              <div 
                key={title} 
                className="glass-card p-6 text-center hover:bg-accent/30 transition-all hover-scale animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
                <p className="font-body text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
            Our Process
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discover', desc: 'Deep research into your challenges and opportunities' },
              { step: '02', title: 'Design', desc: 'Architect solutions aligned with your goals' },
              { step: '03', title: 'Develop', desc: 'Build with precision and quality at every step' },
              { step: '04', title: 'Deliver', desc: 'Deploy, optimize, and measure impact' },
            ].map(({ step, title, desc }, index) => (
              <div 
                key={step} 
                className="text-center animate-fade-in hover-scale"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center hover:scale-110 transition-transform">
                  <span className="font-heading font-bold text-xl text-primary-foreground">{step}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-6">
            Let's Build Something Intelligent Together
          </h2>
          <p className="font-body text-lg text-primary-foreground/80 mb-8">
            Schedule a consultation to discuss your project requirements and discover 
            how RESTK can accelerate your digital transformation.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-heading font-semibold rounded-lg hover:bg-secondary/90 hover:scale-105 transition-all"
          >
            Start Your Clarity Audit <ArrowRight className="w-5 h-5" />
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

export default Services;
