import { Users, Calendar, Mic, BookOpen, ExternalLink } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

const responsibilities = [
  { icon: Calendar, text: 'Organizing coding events and workshops' },
  { icon: Mic, text: 'Coordinating with speakers and team members' },
  { icon: Users, text: 'Supporting community growth and student learning' },
  { icon: BookOpen, text: 'Managing planning, hosting, and execution of sessions' },
];

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="max-w-3xl mx-auto">
            <div className="glass-card-hover p-8 relative overflow-hidden">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-1 h-full rounded-full" style={{ background: 'var(--gradient-primary)' }} />

              <div className="pl-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-foreground">Co-Organizer</h3>
                  <span className="tech-badge mt-1 sm:mt-0">Community Role</span>
                </div>
                <a
                  href="https://www.codebuilders.co.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary font-medium text-sm inline-flex items-center gap-1.5 mb-1 hover:underline"
                >
                  Code Builders <ExternalLink size={13} />
                </a>
                <p className="text-muted-foreground text-sm mb-6">
                  Som Lalit Institute of Computer Applications
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {responsibilities.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-[hsl(var(--primary)/0.05)]"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'hsl(var(--primary) / 0.12)' }}>
                        <item.icon className="text-primary" size={16} />
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed pt-1.5">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
