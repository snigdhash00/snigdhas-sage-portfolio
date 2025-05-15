
import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      // Determine which section is in view
      const sections = ['home', 'about', 'experience', 'projects'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100) {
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
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 shadow-sm backdrop-blur-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link 
          to="home" 
          smooth={true} 
          duration={500} 
          className="font-display font-bold text-xl text-dark cursor-pointer"
        >
          Snigdha
        </Link>
        
        <nav className="hidden md:flex space-x-6">
          {['Home', 'About', 'Experience', 'Projects'].map((item) => (
            <Link
              key={item}
              to={item.toLowerCase()}
              smooth={true}
              duration={500}
              offset={-70}
              className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
            >
              {item}
            </Link>
          ))}
        </nav>
        
        <div className="flex space-x-4">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-dark/80 hover:text-dark transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-dark/80 hover:text-dark transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="mailto:contact@example.com" aria-label="Email" className="text-dark/80 hover:text-dark transition-colors">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
