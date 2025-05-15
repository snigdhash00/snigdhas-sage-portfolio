
import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Index = () => {
  const [activeSection, setActiveSection] = useState('about');
  
  useEffect(() => {
    const handleScroll = () => {
      // Determine which section is in view
      const sections = ['about', 'experience', 'projects'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-sage-medium">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row">
          {/* Left sidebar - Fixed position on larger screens */}
          <div className="md:w-1/3 lg:w-1/4 md:fixed md:h-screen py-12 md:py-20">
            <div className="md:h-full flex flex-col justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 text-white">Snigdha</h1>
                <h2 className="text-lg md:text-xl font-display mb-8 text-white/80">Front End Engineer</h2>
                <p className="mb-12 pr-4 text-white/80 text-sm md:text-base">
                  I build accessible, pixel-perfect digital experiences for the web.
                </p>
                
                <nav className="mb-12">
                  <ul className="space-y-5">
                    {[
                      { id: 'about', label: 'About' },
                      { id: 'experience', label: 'Experience' },
                      { id: 'projects', label: 'Projects' }
                    ].map((item) => (
                      <li key={item.id}>
                        <Link
                          to={item.id}
                          smooth={true}
                          duration={500}
                          spy={true}
                          offset={-50}
                          className={`nav-link text-base relative cursor-pointer ${
                            activeSection === item.id ? 'text-white font-medium' : 'text-white/60 hover:text-white/80'
                          }`}
                        >
                          {activeSection === item.id && (
                            <span className="absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-white"></span>
                          )}
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              
              <div className="hidden md:flex space-x-5 pb-8">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/70 hover:text-white transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="mailto:contact@example.com" aria-label="Email" className="text-white/70 hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Right content - Scrollable content */}
          <div className="md:w-2/3 lg:w-3/4 md:ml-auto">
            <main>
              {/* About Section */}
              <section id="about" className="py-16 md:py-20">
                <div className="max-w-3xl">
                  <p className="text-base mb-5 text-white">
                    I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering. My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
                  </p>
                  
                  <p className="text-base mb-5 text-white">
                    Currently, I'm a Front-End Engineer specializing in accessibility. I contribute to the creation and maintenance of UI components, ensuring platforms meet web accessibility standards and best practices to deliver an inclusive user experience.
                  </p>
                  
                  <p className="text-base mb-6 text-white">
                    In my spare time, I'm usually reading, exploring new places, or working on personal coding projects to expand my skills.
                  </p>
                  
                  <div className="mt-6">
                    <h3 className="text-lg font-display font-semibold mb-3 text-white">Technologies I work with:</h3>
                    <div className="flex flex-wrap">
                      {["JavaScript", "TypeScript", "React", "HTML & CSS", "Next.js", "Tailwind CSS", "Node.js", "Git"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              
              {/* Experience Section */}
              <section id="experience" className="py-14">
                <div className="max-w-3xl space-y-14">
                  {/* Experience Item 1 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        Senior Frontend Engineer
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <span className="mr-1">• TechCorp</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                      <span className="text-white/70 text-xs mt-1 md:mt-0">2021 — Present</span>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      Build and maintain critical components used across the product. Work closely with cross-functional teams, including developers, designers, and product managers, to implement and advocate for best practices in web accessibility.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["JavaScript", "TypeScript", "React", "Storybook"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Experience Item 2 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        Lead Engineer
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <span className="mr-1">• WebSolutions</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                      <span className="text-white/70 text-xs mt-1 md:mt-0">2018 — 2021</span>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      Built high-quality websites, design systems, and digital experiences for a diverse array of projects. Provided leadership within engineering department through close collaboration, knowledge sharing, and spearheading the development of internal tools.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["JavaScript", "TypeScript", "HTML & CSS", "React", "Next.js", "Node.js"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Experience Item 3 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        UI Engineer
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <span className="mr-1">• DesignStudio</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                      <span className="text-white/70 text-xs mt-1 md:mt-0">2017</span>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      Developed and styled interactive web applications, including user interfaces for web applications and responsive designs.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["JavaScript", "HTML & CSS", "React"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              
              {/* Projects Section */}
              <section id="projects" className="py-14">
                <div className="max-w-3xl space-y-14">
                  {/* Project Item 1 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        Portfolio Website
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      A personal portfolio website built with React and Tailwind CSS. Features smooth scrolling, responsive design, and a clean, modern interface.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["React", "Tailwind CSS", "Vite"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Project Item 2 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        Task Management App
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      A web application for managing tasks and projects. Includes features like task categorization, due dates, and progress tracking.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["React", "TypeScript", "Firebase"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Project Item 3 */}
                  <div>
                    <div className="flex flex-col md:flex-row justify-between mb-2">
                      <h3 className="text-lg font-display font-bold flex items-center text-white">
                        E-commerce Website
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center ml-2 text-white hover:text-white/80">
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </h3>
                    </div>
                    
                    <p className="mb-3 text-sm text-white">
                      A fully responsive e-commerce website with product listings, cart functionality, and checkout process.
                    </p>
                    
                    <div className="flex flex-wrap">
                      {["Next.js", "Tailwind CSS", "Stripe API"].map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              
              {/* Footer */}
              <footer className="py-8 border-t border-white/20">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="mb-4 md:mb-0">
                    <p className="text-white/70 text-xs">© {new Date().getFullYear()} Snigdha. All rights reserved.</p>
                  </div>
                  
                  <div className="flex md:hidden space-x-6 mb-4">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-white/70 hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/70 hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:contact@example.com" aria-label="Email" className="text-white/70 hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                  
                  <div className="text-xs text-white/60">
                    <p>Built with React & Tailwind CSS</p>
                  </div>
                </div>
              </footer>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
