import { ArrowDown, Download, Mail, Rocket } from 'lucide-react';
import { useTypingEffect } from '@/hooks/useTypingEffect.js';
import profileImg from '@/assets/profile.jpg';

const roles = [
  'Full Stack Developer',
  'MERN Stack Enthusiast',
  'React Developer',
  'Problem Solver',
];

export default function HeroSection() {
  const typedText = useTypingEffect(roles);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-[100px]" style={{ background: 'hsl(var(--neon-blue))' }} />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-15 blur-[100px]" style={{ background: 'hsl(var(--neon-purple))' }} />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <p className="text-primary font-code text-sm mb-3 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              👋 Hello, I'm
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <span className="text-foreground">Dhara </span>
              <span className="gradient-text">Vadgama</span>
            </h1>
            <div className="text-xl sm:text-2xl text-muted-foreground mb-4 h-9 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <span className="text-foreground">{typedText}</span>
              <span className="typing-cursor" />
            </div>
            <p className="text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 animate-fade-up leading-relaxed" style={{ animationDelay: '0.4s' }}>
              Turning ideas into real-time experiences through code.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: '0.5s' }}>
              <a href="#projects" className="btn-primary flex items-center gap-2">
                <Rocket size={18} /> View Projects
              </a>
              <a href="/Dhara_resume.docx" download className="btn-outline-glow flex items-center gap-2">
                <Download size={18} /> Download Resume
              </a>
              <a href="#contact" className="btn-outline-glow flex items-center gap-2">
                <Mail size={18} /> Contact Me
              </a>
            </div>
          </div>

          {/* Profile image */}
          <div className="flex-shrink-0 order-1 lg:order-2 animate-fade-up flex justify-center" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <div
                className="rounded-full overflow-hidden gradient-border animate-float"
                style={{ width: '280px', height: '280px' }}
              >
                <img src={profileImg} alt="Dhara Vadgama" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full animate-glow-pulse" style={{ background: 'var(--gradient-primary)', filter: 'blur(8px)', opacity: 0.5 }} />
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
        <ArrowDown size={24} />
      </a>
    </section>
  );
}
