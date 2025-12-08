import { useState } from 'react';
import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/shared/Footer';
import { FloatingContact } from '@/components/shared/FloatingContact';
import { Mail, Phone, MapPin, Send, Clock, Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { 
  ScrollReveal, 
  FloatingElement, 
  ScaleOnHover 
} from '@/components/animations/ScrollReveal';

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'restk.solutions@gmail.com', href: 'mailto:restk.solutions@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+263 774 095 586', href: 'tel:+263774095586' },
    { icon: MapPin, label: 'Location', value: 'Harare, Zimbabwe\nAfrica', href: null },
    { icon: Clock, label: 'Business Hours', value: 'Mon - Fri: 8AM - 5PM (CAT)\nSat: 9AM - 1PM', href: null },
  ];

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
              Get In <span className="text-primary">Touch</span>
            </motion.h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              Ready to transform your business with intelligent software solutions? 
              Let's start a conversation about your unique challenges.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-padding relative">
        <FloatingElement yOffset={25} duration={6} className="absolute top-40 right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 relative z-10">
          {/* Contact Form */}
          <ScrollReveal direction="left">
            <ScaleOnHover scale={1.02}>
              <motion.div 
                className="glass-card p-8"
                whileHover={{ boxShadow: '0 20px 50px -20px hsl(var(--primary) / 0.3)' }}
              >
                <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                  Send Us a Message
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="font-body text-sm text-muted-foreground mb-2 block">Full Name *</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="bg-secondary/50 border-border"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                    >
                      <label className="font-body text-sm text-muted-foreground mb-2 block">Email Address *</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="bg-secondary/50 border-border"
                      />
                    </motion.div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="font-body text-sm text-muted-foreground mb-2 block">Company</label>
                      <Input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company Name"
                        className="bg-secondary/50 border-border"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                    >
                      <label className="font-body text-sm text-muted-foreground mb-2 block">Phone Number</label>
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+263 xxx xxx xxx"
                        className="bg-secondary/50 border-border"
                      />
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="font-body text-sm text-muted-foreground mb-2 block">Your Message *</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your project or challenge..."
                      className="bg-secondary/50 border-border resize-none"
                    />
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-semibold"
                    >
                      {isSubmitting ? (
                        <motion.span
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Sending...
                        </motion.span>
                      ) : (
                        <>
                          Send Message <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </ScaleOnHover>
          </ScrollReveal>

          {/* Contact Info */}
          <div className="space-y-8">
            <ScrollReveal direction="right">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Contact Information
              </h2>
            </ScrollReveal>
            
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, label, value, href }, index) => (
                <ScrollReveal key={label} delay={index * 0.1} direction="right">
                  <motion.div 
                    className="flex items-start gap-4"
                    whileHover={{ x: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <motion.div 
                      className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0"
                      whileHover={{ rotate: 15, scale: 1.1, backgroundColor: 'hsl(var(--primary))' }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Icon className="w-5 h-5 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{label}</h3>
                      {href ? (
                        <a href={href} className="font-body text-muted-foreground hover:text-primary transition-colors whitespace-pre-line">
                          {value}
                        </a>
                      ) : (
                        <p className="font-body text-muted-foreground whitespace-pre-line">{value}</p>
                      )}
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>

            {/* Social Links */}
            <ScrollReveal delay={0.4} direction="right">
              <motion.div 
                className="glass-card p-6"
                whileHover={{ boxShadow: '0 15px 40px -15px hsl(var(--primary) / 0.2)' }}
              >
                <h3 className="font-heading font-semibold text-foreground mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  <motion.a 
                    href="https://wa.me/263774095586" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group"
                    aria-label="WhatsApp"
                    whileHover={{ scale: 1.2, rotate: 10, backgroundColor: 'hsl(var(--primary))' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MessageCircle className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </motion.a>
                  <motion.a 
                    href="https://www.instagram.com/restk_solutions?igsh=NGh5dHpweGFxb2xq" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group"
                    aria-label="Instagram"
                    whileHover={{ scale: 1.2, rotate: -10, backgroundColor: 'hsl(var(--primary))' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Instagram className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </motion.a>
                </div>
              </motion.div>
            </ScrollReveal>

            {/* Quick Response */}
            <ScrollReveal delay={0.5} direction="right">
              <motion.div 
                className="glass-card p-6 bg-primary/10"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <h3 className="font-heading font-semibold text-foreground mb-2">Quick Response Guarantee</h3>
                <p className="font-body text-sm text-muted-foreground">
                  We respond to all inquiries within 24 hours. For urgent matters, 
                  please call us directly.
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingContact />
    </main>
  );
};

export default Contact;
