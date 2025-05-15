
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-10 bg-soft-white border-t border-sage-light">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-dark/70">© {new Date().getFullYear()} Snigdha. All rights reserved.</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-dark/70 hover:text-dark transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-dark/70 hover:text-dark transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:contact@example.com" aria-label="Email" className="text-dark/70 hover:text-dark transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
          
          <div className="mt-4 md:mt-0 text-sm text-dark/60">
            <p>Built with React & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
