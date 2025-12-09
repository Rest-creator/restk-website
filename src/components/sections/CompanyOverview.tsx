import { Check, Target, Lightbulb, Shield, Users, TrendingUp, Zap, Award } from 'lucide-react';

const coreValues = [
  { icon: Lightbulb, label: 'Innovation with Purpose' },
  { icon: Zap, label: 'Intelligence in Action' },
  { icon: Target, label: 'Clarity through Craftsmanship' },
  { icon: Shield, label: 'Integrity in Every Byte' },
  { icon: Users, label: 'Collaboration over Competition' },
  { icon: TrendingUp, label: 'Growth through Learning' },
  { icon: Zap, label: 'Empowerment through Technology' },
  { icon: Award, label: 'Excellence as Standard' },
];

const revenueStreams = [
  { name: 'Custom Software Projects', percentage: 45 },
  { name: 'Data Analytics & AI Services', percentage: 30 },
  { name: 'Retainer/Maintenance Services', percentage: 15 },
  { name: 'Research & Consulting', percentage: 10 },
];

export const CompanyOverview = () => {
  return (
    <section id="company-overview" className="bg-hero-gradient text-foreground">
      {/* Header */}
      <div className="section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-center">
            Company Overview
          </h2>
          <p className="font-heading text-xl md:text-2xl text-center text-primary-foreground/90 mb-4">
            Clarity. Intelligence. Growth.
          </p>
          <p className="text-center text-primary-foreground/80 max-w-2xl mx-auto font-body">
            Delivering quality and elegance in every solution we craft
          </p>
        </div>
      </div>

      {/* What RESTK Stands For */}
      <div className="section-padding bg-hero-gradient">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl mb-8 text-center">
            What RESTK Stands For
          </h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {['Research', 'Engineering', 'Science', 'Technology', 'Knowledge'].map((word, index) => (
              <div
                key={word}
                className="glass-card px-6 py-4 bg-secondary/40 backdrop-blur-sm"
              >
                <span className="font-heading font-bold text-2xl md:text-3xl text-primary-foreground">
                  {word.charAt(0)}
                </span>
                <span className="font-body text-lg md:text-xl text-primary-foreground/80">
                  {word.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Identity */}
      <div className="section-padding">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-heading font-semibold text-2xl mb-6">Core Identity</h3>
            <p className="text-primary-foreground/90 font-body text-lg leading-relaxed mb-6">
              We are a <span className="font-semibold text-primary-foreground">real market, innovation-driven digital intelligence lab</span>. 
              Our work transforms complex challenges into elegant, scalable solutions.
            </p>
            <div className="glass-card p-6 bg-secondary/30">
              <h4 className="font-heading font-semibold text-lg mb-3">Our Position</h4>
              <p className="text-primary-foreground/80 font-body">
                Africa's leading Full Stack Intelligent Software Laboratory for Hire
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-2xl mb-6">Our Mission</h3>
            <p className="text-primary-foreground/90 font-body text-lg leading-relaxed">
              To make <span className="font-semibold text-primary-foreground">Software, AI and Big Data Analytics</span> work 
              for real business impact. We don't just build technology—we engineer solutions that drive measurable growth.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Check className="w-6 h-6 text-primary-foreground" />
              <span className="font-body">Research-driven approach</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <Check className="w-6 h-6 text-primary-foreground" />
              <span className="font-body">Innovation lab model</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <Check className="w-6 h-6 text-primary-foreground" />
              <span className="font-body">ROI-focused delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="section-padding bg-hero-gradient">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl mb-10 text-center">
            Core Values
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {coreValues.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="glass-card p-4 md:p-6 bg-secondary/30 text-center hover:bg-secondary/50 transition-colors"
              >
                <Icon className="w-8 h-8 mx-auto mb-3 text-primary-foreground" />
                <p className="font-body text-sm md:text-base text-primary-foreground/90">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Streams */}
      <div className="section-padding">
        <div className="max-w-4xl mx-auto">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl mb-10 text-center">
            Revenue Streams
          </h3>
          <div className="space-y-6">
            {revenueStreams.map(({ name, percentage }) => (
              <div key={name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-body text-primary-foreground/90">{name}</span>
                  <span className="font-heading font-semibold">{percentage}%</span>
                </div>
                <div className="h-3 bg-secondary/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-foreground/80 rounded-full transition-all duration-1000"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social Impact */}
      <div className="section-padding bg-hero-gradient">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-heading font-semibold text-2xl md:text-3xl mb-10 text-center">
            Social Impact & Sustainability
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-card p-6 bg-secondary/30">
              <h4 className="font-heading font-semibold text-lg mb-3">Engineering Sovereignty</h4>
              <p className="text-primary-foreground/80 font-body text-sm">
                Building local capacity and reducing dependency on external tech solutions
              </p>
            </div>
            <div className="glass-card p-6 bg-secondary/30">
              <h4 className="font-heading font-semibold text-lg mb-3">Knowledge Democratization</h4>
              <p className="text-primary-foreground/80 font-body text-sm">
                Making advanced technology accessible to businesses of all sizes
              </p>
            </div>
            <div className="glass-card p-6 bg-secondary/30">
              <h4 className="font-heading font-semibold text-lg mb-3">Digital-First Operations</h4>
              <p className="text-primary-foreground/80 font-body text-sm">
                Enabling sustainable, efficient business practices through technology
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="section-padding border-t border-border/30 bg-hero-gradient">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-heading text-xl mb-4">RESTK Solutions Pvt Ltd</p>
          <p className="text-primary-foreground/60 font-body text-sm">
            © {new Date().getFullYear()} RESTK Solutions. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
};
