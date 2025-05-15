
import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and Tailwind CSS. Features smooth scrolling, responsive design, and a clean, modern interface.",
    technologies: ["React", "Tailwind CSS", "Vite"],
    link: "https://example.com"
  },
  {
    title: "Task Management App",
    description: "A web application for managing tasks and projects. Includes features like task categorization, due dates, and progress tracking.",
    technologies: ["React", "TypeScript", "Firebase"],
    link: "https://example.com"
  },
  {
    title: "E-commerce Website",
    description: "A fully responsive e-commerce website with product listings, cart functionality, and checkout process.",
    technologies: ["Next.js", "Tailwind CSS", "Stripe API"],
    link: "https://example.com"
  }
];

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    
    const section = document.getElementById('projects');
    if (section) observer.observe(section);
    
    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`bg-soft-white border border-sage-light rounded-lg overflow-hidden hover:shadow-md transition-shadow ${
                isVisible ? `animate-fade-in animate-delay-${index * 100}` : 'opacity-0'
              }`}
            >
              <div className="p-6">
                <h3 className="text-xl font-display font-bold mb-3">{project.title}</h3>
                <p className="text-dark/80 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sage hover:text-sage-dark font-medium transition-colors"
                >
                  View Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
