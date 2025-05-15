
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-soft-white pt-20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl opacity-0 animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold mb-6 leading-tight">
            Snigdha
          </h1>
          <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 opacity-0 animate-fade-in animate-delay-100">
            Front End Engineer
          </h2>
          <p className="text-lg mb-8 max-w-2xl opacity-0 animate-fade-in animate-delay-200">
            I build accessible, pixel-perfect digital experiences for the web.
          </p>
          
          <div className="opacity-0 animate-fade-in animate-delay-300">
            <Link
              to="about"
              smooth={true}
              duration={500}
              offset={-70}
              className="inline-flex items-center bg-sage hover:bg-sage-dark text-white py-3 px-6 rounded-lg font-medium transition-colors duration-300"
            >
              Learn more about me
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
