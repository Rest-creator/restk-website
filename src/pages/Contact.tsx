import { useState } from 'react';
import { Navigation } from '@/components/navigation/Navigation';
import { Mail, Phone, MapPin, Send, Clock, Instagram, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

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

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-12 lg:px-20 bg-hero-gradient">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Get In <span className="text-primary">Touch</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
            Ready to transform your business with intelligent software solutions? 
            Let's start a conversation about your unique challenges.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glass-card p-8 animate-fade-in hover-scale">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
              Send Us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-muted-foreground mb-2 block">Full Name *</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="bg-secondary/50 border-border"
                  />
                </div>
                <div>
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
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-sm text-muted-foreground mb-2 block">Company</label>
                  <Input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company Name"
                    className="bg-secondary/50 border-border"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-muted-foreground mb-2 block">Phone Number</label>
                  <Input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+263 xxx xxx xxx"
                    className="bg-secondary/50 border-border"
                  />
                </div>
              </div>
              
              <div>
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
              </div>
              
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-semibold"
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading font-bold text-2xl text-foreground mb-6">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Email</h3>
                    <a href="mailto:restk.solutions@gmail.com" className="font-body text-muted-foreground hover:text-primary transition-colors">
                      restk.solutions@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Phone</h3>
                    <a href="tel:+263242123456" className="font-body text-muted-foreground hover:text-primary transition-colors">
                      +263 242 123 456
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Location</h3>
                    <p className="font-body text-muted-foreground">
                      Harare, Zimbabwe<br />
                      Africa
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground">Business Hours</h3>
                    <p className="font-body text-muted-foreground">
                      Monday - Friday: 8:00 AM - 5:00 PM (CAT)<br />
                      Saturday: 9:00 AM - 1:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card p-6 animate-fade-in">
              <h3 className="font-heading font-semibold text-foreground mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                <a 
                  href="https://wa.me/263774095586" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all hover-scale group"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </a>
                <a 
                  href="https://www.instagram.com/restk_solutions?igsh=NGh5dHpweGFxb2xq" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all hover-scale group"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </a>
              </div>
            </div>

            {/* Quick Response */}
            <div className="glass-card p-6 bg-primary/10">
              <h3 className="font-heading font-semibold text-foreground mb-2">Quick Response Guarantee</h3>
              <p className="font-body text-sm text-muted-foreground">
                We respond to all inquiries within 24 hours. For urgent matters, 
                please call us directly.
              </p>
            </div>
          </div>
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

export default Contact;
