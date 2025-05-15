
import { useState, useEffect } from 'react';

const experiences = [
  {
    period: "2021 — Present",
    title: "Senior Frontend Engineer",
    company: "TechCorp",
    companyUrl: "https://example.com",
    description: "Build and maintain critical components used across the product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.",
    technologies: ["JavaScript", "TypeScript", "React", "Storybook"]
  },
  {
    period: "2018 — 2021",
    title: "Lead Engineer",
    company: "WebSolutions",
    companyUrl: "https://example.com",
    description: "Built high-quality websites, design systems, and digital experiences for a diverse array of projects. Provided leadership within engineering department through close collaboration, knowledge sharing, and spearheading the development of internal tools.",
    technologies: ["JavaScript", "TypeScript", "HTML & CSS", "React", "Next.js", "Node.js"]
  },
  {
    period: "2017",
    title: "UI Engineer",
    company: "DesignStudio",
    companyUrl: "https://example.com",
    description: "Developed and styled interactive web applications, including user interfaces for web applications and responsive designs.",
    technologies: ["JavaScript", "HTML & CSS", "React"]
  }
];

const Experience = () => {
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
    
    const section = document.getElementById('experience');
    if (section) observer.observe(section);
    
    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="experience" className="py-20 bg-soft-white">
      <div className="container mx-auto px-6">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Experience</h2>
        
        <div className="space-y-12">
          {experiences.map((job, index) => (
            <div 
              key={index} 
              className={`flex flex-col md:flex-row max-w-4xl ${
                isVisible ? `animate-fade-in animate-delay-${index * 100}` : 'opacity-0'
              }`}
            >
              <div className="md:w-1/4 mb-4 md:mb-0">
                <p className="text-dark/70 text-sm md:text-base">{job.period}</p>
              </div>
              
              <div className="md:w-3/4">
                <h3 className="text-xl font-display font-bold flex items-center">
                  <span>{job.title}</span>
                  <span className="mx-2">·</span>
                  <a 
                    href={job.companyUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sage hover:text-sage-dark transition-colors inline-flex items-center"
                  >
                    {job.company}
                  </a>
                </h3>
                
                <p className="my-4">{job.description}</p>
                
                <div className="flex flex-wrap mt-3">
                  {job.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
