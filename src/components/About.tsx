
import { useState, useEffect } from 'react';

const About = () => {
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
    
    const section = document.getElementById('about');
    if (section) observer.observe(section);
    
    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>About</h2>
        
        <div className={`max-w-3xl ${isVisible ? 'animate-fade-in animate-delay-100' : 'opacity-0'}`}>
          <p className="mb-6 text-lg">
            I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering. My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
          </p>
          
          <p className="mb-6 text-lg">
            Currently, I'm a Front-End Engineer specializing in accessibility. I contribute to the creation and maintenance of UI components, ensuring platforms meet web accessibility standards and best practices to deliver an inclusive user experience.
          </p>
          
          <p className="mb-8 text-lg">
            In my spare time, I'm usually reading, exploring new places, or working on personal coding projects to expand my skills.
          </p>
          
          <div className="mt-8">
            <h3 className="text-xl font-display font-semibold mb-4">Technologies I work with:</h3>
            <div className="flex flex-wrap">
              {["JavaScript", "TypeScript", "React", "HTML & CSS", "Next.js", "Tailwind CSS", "Node.js", "Git"].map((tech) => (
                <span key={tech} className="tech-badge">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
