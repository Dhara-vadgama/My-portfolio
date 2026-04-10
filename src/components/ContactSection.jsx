import { useState } from 'react';
import { Mail, Github, Linkedin, Send, Code2 } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            <div>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I'm always open to new opportunities and collaborations. Feel free to reach out!
              </p>
              <div className="space-y-4">
                <a href="mailto:dharavadgama11@gmail.com" className="glass-card-hover p-4 flex items-center gap-4">
                  <Mail className="text-primary" size={20} />
                  <span className="text-muted-foreground text-sm">dharavadgama11@gmail.com</span>
                </a>
                <a href="https://github.com/Dhara-vadgama" target="_blank" rel="noreferrer" className="glass-card-hover p-4 flex items-center gap-4">
                  <Github className="text-primary" size={20} />
                  <span className="text-muted-foreground text-sm">github.com/Dhara-vadgama</span>
                </a>
                <a href="https://www.linkedin.com/in/dhara-vadgama-/" target="_blank" rel="noreferrer" className="glass-card-hover p-4 flex items-center gap-4">
                  <Linkedin className="text-primary" size={20} />
                  <span className="text-muted-foreground text-sm">linkedin.com/in/dhara-vadgama</span>
                </a>
                <a href="https://leetcode.com/u/Dhara-vadgama/" target="_blank" rel="noreferrer" className="glass-card-hover p-4 flex items-center gap-4">
                  <Code2 className="text-primary" size={20} />
                  <span className="text-muted-foreground text-sm">leetcode.com/u/Dhara-vadgama</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm"
              />
              <textarea
                placeholder="Your Message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors text-sm resize-none"
              />
              <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
