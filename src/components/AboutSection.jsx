import { Code2, Globe, Lightbulb, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

const highlights = [
  { icon: GraduationCap, label: 'BCA Student', desc: 'Gujarat University' },
  { icon: Code2, label: 'Full Stack', desc: 'MERN Stack' },
  { icon: Globe, label: 'Real-Time Apps', desc: 'WebRTC & Socket.IO' },
  { icon: Lightbulb, label: 'Problem Solver', desc: 'Creative Thinker' },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm a <span className="text-foreground font-medium">BCA 2nd year student</span> at Gujarat University, passionate about building
              <span className="text-primary"> real-time web applications</span>. I specialize in full-stack development with the MERN stack,
              and I'm deeply interested in creating scalable systems that solve real-world problems.
              I love exploring new technologies and constantly pushing my boundaries as a developer.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item, i) => (
              <div key={item.label} className="glass-card-hover p-6 text-center" style={{ transitionDelay: `${i * 100}ms` }}>
                <item.icon className="mx-auto mb-3 text-primary" size={28} />
                <h3 className="font-semibold text-foreground text-sm">{item.label}</h3>
                <p className="text-muted-foreground text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
