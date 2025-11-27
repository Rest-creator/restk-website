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
    <section id="company-overview" className="bg-background">
      {/* Hero Headline Block */}
      <div className="section-padding bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-90" />
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-primary-foreground mb-6 text-center leading-tight">
            End Digital Chaos.<br />
            <span className="text-foreground/90">Engineer Intelligence.</span><br />
            Accelerate Growth.
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90 text-center max-w-4xl mx-auto mb-10">
            Africa's Leading <strong>Intelligent Software Laboratory</strong>. We transform complex data and research 
            into clear, custom <strong>Full Stack Software Development</strong> solutions that deliver measurable <strong>Business Impact ROI</strong>.
          </p>
          <div className="flex justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-heading font-bold text-lg rounded-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              START YOUR CLARITY AUDIT <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* The RESTK Difference */}
      <div className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
            The Difference is in the <span className="text-primary">R.E.S.T.K.</span>
          </h2>
          <p className="font-body text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Research-Driven Software that Delivers Results
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="glass-card p-8 hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">From Research to Revenue</h3>
              </div>
              <p className="font-body text-muted-foreground leading-relaxed">
                We don't just execute requirements. We integrate deep <strong className="text-foreground">Data Science</strong> and 
                proprietary research to discover hidden inefficiencies and engineer solutions that 
                guarantee a <strong className="text-primary">higher return on investment</strong>.
              </p>
            </div>
            
            <div className="glass-card p-8 hover:bg-accent/20 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">The Intelligence Lab Model</h3>
              </div>
              <p className="font-body text-muted-foreground leading-relaxed">
                We operate as a Pan-African <strong className="text-foreground">Digital Transformation</strong> partner, 
                providing the innovative capacity of an R&D lab for hire, focusing on 
                <strong className="text-primary"> Scalable Operational Efficiency</strong> for SMEs and corporate enterprises.
              </p>
            </div>
          </div>

          {/* RESTK Acronym */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {['Research', 'Engineering', 'Science', 'Technology', 'Knowledge'].map((word) => (
              <div
                key={word}
                className="glass-card px-6 py-4 bg-accent/30 hover:bg-accent/50 transition-colors"
              >
                <span className="font-heading font-bold text-2xl md:text-3xl text-primary">
                  {word.charAt(0)}
                </span>
                <span className="font-body text-lg md:text-xl text-foreground/80">
                  {word.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Solutions - Maximizing ROI */}
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
            Our Solutions: <span className="text-primary">Maximizing Your ROI</span>
          </h2>
          <p className="font-body text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
            Integrated services designed to transform challenges into competitive advantages
          </p>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Custom Software */}
            <div className="glass-card p-8 border-t-4 border-t-primary">
              <div className="flex items-center justify-between mb-6">
                <Code className="w-10 h-10 text-primary" />
                <span className="font-heading font-bold text-3xl text-primary">60%</span>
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
                {['Full Stack Development', 'System Integration', 'API Architecture', 'Cloud Solutions'].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-body text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* AI & Analytics */}
            <div className="glass-card p-8 border-t-4 border-t-primary">
              <div className="flex items-center justify-between mb-6">
                <Brain className="w-10 h-10 text-primary" />
                <span className="font-heading font-bold text-3xl text-primary">25%</span>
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
                {['Machine Learning', 'Predictive Analytics', 'Business Intelligence', 'Data Engineering'].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-body text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Strategic Partnership */}
            <div className="glass-card p-8 border-t-4 border-t-primary">
              <div className="flex items-center justify-between mb-6">
                <Users className="w-10 h-10 text-primary" />
                <span className="font-heading font-bold text-3xl text-primary">15%</span>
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
                {['Ongoing Support', 'R&D Consulting', 'Performance Optimization', 'Tech Advisory'].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-body text-sm text-foreground/80">
                    <Check className="w-4 h-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="section-padding bg-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12 text-center">
            Built on <span className="text-primary">Strong Values</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {coreValues.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="glass-card p-4 md:p-6 bg-accent/20 text-center hover:bg-accent/40 transition-colors"
              >
                <Icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <p className="font-body text-sm md:text-base text-foreground/90">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Digital Transformation Vision */}
      <div className="section-padding bg-primary">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary-foreground mb-6 text-center">
            Pioneering <span className="text-secondary-foreground">Digital Transformation</span> in Africa
          </h2>
          <p className="font-body text-lg text-primary-foreground/90 text-center max-w-3xl mx-auto mb-12">
            Our vision: To be Africa's leading Full Stack <strong>Intelligent Software Laboratory</strong>, 
            delivering <strong>Harare-based tech solutions</strong> that compete on the global stage.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6 bg-secondary/30">
              <Shield className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-3">
                Engineering Sovereignty
              </h3>
              <p className="font-body text-primary-foreground/80 text-sm">
                Creating equitable access to innovation, empowering emerging markets to build their own technological future.
              </p>
            </div>
            
            <div className="glass-card p-6 bg-secondary/30">
              <Globe className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-3">
                Knowledge Democratization
              </h3>
              <p className="font-body text-primary-foreground/80 text-sm">
                Making advanced R&D and intelligent solutions accessible to underserved research communities worldwide.
              </p>
            </div>
            
            <div className="glass-card p-6 bg-secondary/30">
              <TrendingUp className="w-10 h-10 text-primary-foreground mb-4" />
              <h3 className="font-heading font-semibold text-lg text-primary-foreground mb-3">
                Digital-First Operations
              </h3>
              <p className="font-body text-primary-foreground/80 text-sm">
                Enabling sustainable, efficient business practices through intelligent technology adoption.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="section-padding bg-hero-gradient">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">
            Ready to <span className="text-primary">Transform</span> Your Business?
          </h2>
          <p className="font-body text-lg text-muted-foreground mb-8">
            Join the growing list of enterprises achieving digital excellence with RESTK Solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-heading font-bold rounded-lg hover:bg-primary/90 transition-all shadow-glow"
            >
              START YOUR CLARITY AUDIT <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-heading font-semibold rounded-lg hover:bg-primary/10 transition-colors"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="section-padding border-t border-border bg-secondary">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-heading text-xl text-foreground mb-2">RESTK Solutions Pvt Ltd</p>
          <p className="font-body text-sm text-primary mb-4">Clarity. Intelligence. Growth.</p>
          <p className="text-muted-foreground font-body text-sm">
            © {new Date().getFullYear()} RESTK Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
};
