import { ExternalLink, Github, Video, MapPin, Cloud as CloudIcon } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

const projects = [
  {
    title: 'Talkify',
    subtitle: 'Real-Time Video Meeting Application',
    description: 'Multi-user video/audio calling with live chat. Powered by WebRTC peer-to-peer streaming and Socket.IO signaling. Features screen sharing, mic/camera control, and dynamic grid layout.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'WebRTC', 'Socket.IO'],
    icon: Video,
    gradient: 'from-blue-500/20 to-cyan-500/20',
    live: 'https://talkify-1-p3j2.onrender.com/',
    github: 'https://github.com/Dhara-vadgama/Talkify'
  },
  {
    title: 'WanderHive',
    subtitle: 'Travel & Accommodation Platform',
    description: 'Full-stack platform to explore and manage listings with authentication, image upload, and REST APIs. Mapbox integration for location-based search and Cloudinary for image storage.',
    tech: ['HTML', 'CSS', 'JavaScript', 'EJS', 'Node.js', 'MongoDB', 'Mapbox'],
    icon: MapPin,
    gradient: 'from-green-500/20 to-emerald-500/20',
    live: 'https://wanderhive-kdx4.onrender.com/listings',
    github: 'https://github.com/Dhara-vadgama/WanderHive'
  },
  {
    title: 'Weather Now',
    subtitle: 'Weather Application',
    description: 'Fetches real-time weather data using OpenWeather API. Displays temperature, humidity, and conditions with search functionality and comprehensive error handling.',
    tech: ['React.js', 'OpenWeather API', 'Material UI'],
    icon: CloudIcon,
    gradient: 'from-purple-500/20 to-pink-500/20',
    live: 'https://wheather-now-eight.vercel.app/',
    github: 'https://github.com/Dhara-vadgama/WheatherNow'
  },
];

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="relative">
      <div ref={ref} className="section-container">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 mx-auto mb-10 rounded-full" style={{ background: 'var(--gradient-primary)' }} />

          <div className="grid gap-8">
            {projects.map((project, i) => (
              <div key={project.title} className="glass-card-hover p-6 sm:p-8 group" style={{ transitionDelay: `${i * 150}ms` }}>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <project.icon size={28} className="text-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">{project.title}</h3>
                    <p className="text-primary text-sm font-medium mb-3">{project.subtitle}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="tech-badge">{t}</span>
                      ))}
                    </div>
                
                       <div className="flex gap-3">
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-primary text-sm py-2 px-4 flex items-center gap-2"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-outline-glow text-sm py-2 px-4 flex items-center gap-2"
                        >
                          <Github size={14} /> GitHub
                        </a>
                      </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
