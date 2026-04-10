import { useScrollReveal } from '@/hooks/useScrollReveal.js';
import { Code2, Layout, Server, Database, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    skills: [
      { name: 'C', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 90 },
    ],
  },
  {
    title: 'Frontend',
    icon: Layout,
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'Bootstrap', level: 80 },
      { name: 'React.js', level: 88 },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 82 },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'SQL', level: 75 },
    ],
  },
  {
    title: 'Tools & Tech',
    icon: Wrench,
    skills: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 90 },
      { name: 'REST APIs', level: 85 },
      { name: 'WebRTC', level: 78 },
      { name: 'Socket.IO', level: 80 },
      { name: 'Mapbox', level: 70 },
      { name: 'Cloudinary', level: 75 },
    ],
  },
];

export default function SkillsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((cat, i) => (
              <div
                key={cat.title}
                className="glass-card-hover p-6 group"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <h3 className="font-semibold text-foreground mb-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110" style={{ background: 'hsl(var(--primary) / 0.12)' }}>
                    <cat.icon className="text-primary" size={20} />
                  </div>
                  {cat.title}
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm text-muted-foreground">{skill.name}</span>
                        <span className="text-xs text-primary font-medium">{skill.level}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            background: 'var(--gradient-primary)',
                            boxShadow: '0 0 8px hsl(var(--primary) / 0.4)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
