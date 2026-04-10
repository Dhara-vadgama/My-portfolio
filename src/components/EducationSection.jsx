import { GraduationCap, Award } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

const education = [
  { title: 'BCA (Gujarat University)', detail: 'SGPA: 9.09 | 8.82 | 8.91', icon: GraduationCap },
  { title: '12th (GSEB)', detail: '92.42%', icon: Award },
  { title: '10th (GSEB)', detail: '92.00%', icon: Award },
];

export default function EducationSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="max-w-2xl mx-auto space-y-6">
            {education.map((item, i) => (
              <div key={item.title} className="glass-card-hover p-6 flex items-center gap-4" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'hsl(var(--primary) / 0.15)' }}>
                  <item.icon className="text-primary" size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-primary text-sm font-medium">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
