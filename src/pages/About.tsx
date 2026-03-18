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

      {/* Meet the Team */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <FloatingElement yOffset={20} duration={5} className="absolute top-20 left-10 w-44 h-44 bg-primary/8 rounded-full blur-3xl" />
          <FloatingElement yOffset={30} duration={7} className="absolute bottom-10 right-20 w-56 h-56 bg-accent/8 rounded-full blur-3xl" />
        </motion.div>

        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollReveal>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4 text-center">
              The Minds Behind <span className="text-primary">RESTK</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-body text-lg text-foreground/60 text-center max-w-2xl mx-auto mb-16">
              Passionate engineers turning bold ideas into intelligent software — from Zimbabwe to the world.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {[
              {
                name: 'Tino',
                handle: 'TINO_SOFTTOUCH',
                tagline: 'Bringing SoftTouch to Engineering',
                role: 'Software Engineer & Co-Founder',
                image: '/team-tino.jpg',
                bio: 'Tino brings an intuitive, human-centered approach to every system he architects. With a philosophy rooted in precision and elegance, he ensures every line of code serves a purpose.',
                skills: ['AI & Machine Learning', 'Full-Stack Development', 'System Architecture'],
              },
              {
                name: 'Winston',
                handle: 'WINSTON_JTHINKER',
                tagline: "Zimbabwe's Own Technology Sweetheart",
                role: 'Quantum Physicist, Managing Director & Co-Founder',
                image: '/team-winston.jpg',
                bio: "Winston's deep-thinking approach to problem-solving drives RESTK's innovation engine. He transforms complex data challenges into clear, scalable solutions that businesses can rely on.",
                skills: ['Quantum Computing', 'Big Data Analytics', 'Strategic Consulting'],
              },
              {
                name: 'Nyasha',
                handle: 'MiSS_NYASHA',
                tagline: 'Bringing Software, AI and Big Data Analytics Together',
                role: 'Chartered Accountant (CTA, IAC) & Co-Founder',
                image: '/team-nyasha.jpg',
                bio: 'Nyasha is a qualified accountant with CTA and IAC (Initial Assessment of Competence) registered with ICAZ. She helps businesses improve revenue, reduce operating costs and get strategic insights from data.',
                skills: ['Chartered Accounting', 'Financial Strategy', 'Business Analytics'],
              },
              {
                name: 'Mutsa',
                handle: 'MUTSA_MYRA',
                tagline: 'Seamless. Timely. Flawless Operations.',
                role: 'Computer Engineer & Operations Manager, Co-Founder',
                image: '/team-mutsa.jpg',
                bio: 'Mutsa combines her computer engineering expertise with operational excellence to keep RESTK running seamlessly. Her meticulous approach ensures timely delivery and flawless execution across all projects.',
                skills: ['Computer Engineering', 'Operations Management', 'Project Coordination'],
              },
            ].map((member, index) => (
              <ScrollReveal key={member.name} delay={index * 0.2}>
                <motion.div
                  className="group relative"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Card */}
                  <div className="glass-card overflow-hidden">
                    {/* Image Section */}
                    <div className="relative h-80 md:h-96 overflow-hidden">
                      <motion.img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                      {/* Handle badge */}
                      <motion.div
                        className="absolute top-4 right-4 px-3 py-1.5 bg-primary/90 backdrop-blur-sm rounded-full"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.2 }}
                      >
                        <span className="font-heading font-bold text-xs text-primary-foreground tracking-wider">
                          {member.handle}
                        </span>
                      </motion.div>

                      {/* Name overlay at bottom of image */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="font-heading font-bold text-2xl md:text-3xl text-foreground">
                          {member.name}
                        </h3>
                        <p className="font-body text-primary text-sm font-medium mt-1">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 pt-4 space-y-4">
                      <p className="font-heading text-sm italic text-foreground/50">
                        "{member.tagline}"
                      </p>
                      <p className="font-body text-foreground/70 leading-relaxed text-sm">
                        {member.bio}
                      </p>

                      {/* Skill tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {member.skills.map((skill) => (
                          <motion.span
                            key={skill}
                            className="px-3 py-1 text-xs font-heading font-medium rounded-full border border-primary/30 text-primary/80 bg-primary/5"
                            whileHover={{ scale: 1.05, borderColor: 'rgba(var(--primary), 0.6)' }}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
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
