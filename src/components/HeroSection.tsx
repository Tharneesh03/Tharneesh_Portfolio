import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Download, X } from 'lucide-react';


const resumeImg = '/photo/Resume/THARNEESH Resume.jpg';

const HeroSection = () => {
  const [showResume, setShowResume] = useState(false);

  const handleViewProjects = () => {
    const element = document.querySelector('#projects');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
        />
      </div>
      {/* Hero gradient overlay */}
      <div className="absolute inset-0 gradient-hero" />
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          {/* User Photo Side */}
          <div className="flex-shrink-0 flex justify-center md:justify-start w-full md:w-auto mb-8 md:mb-0">
            <div className="aspect-w-1 aspect-h-1 w-96">
              <img
                src="/photo/DSC_0283-modified.png"
                alt="Tharneesh Raja"
                className="object-cover w-full h-full rounded-full"
              />
            </div>
          </div>
          {/* Text Content Side */}
          <div className="flex-1 flex flex-col items-center md:items-start justify-center text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.8 }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="text-primary font-medium tracking-widest uppercase mb-4"
              >
                Welcome to my portfolio
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.2, duration: 0.5 }}
                className="font-display text-6xl md:text-8xl lg:text-9xl text-foreground mb-6 leading-none"
              >
                THARNEESH
                <span className="block text-primary">RAJA</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.4 }}
                className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0"
              >
                Full Stack Developer <span className="mx-2">|</span> UI/UX Designer
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <Button
                  variant="netflix"
                  size="xl"
                  onClick={handleViewProjects}
                  className="group"
                >
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  View Projects
                </Button>
                <Button
                  variant="netflix"
                  size="xl"
                  onClick={() => setShowResume(true)}
                  className="group"
                >
                  <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  View Resume
                </Button>
              </motion.div>

              {/* Resume Modal */}
              {showResume && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setShowResume(false)}>
                  <div
                    className="bg-background rounded-lg p-4 max-w-3xl w-full relative flex flex-col items-center"
                    style={{ maxHeight: '90vh' }}
                    onClick={e => e.stopPropagation()}
                  >
                    <button className="absolute top-2 right-2 text-2xl font-bold text-primary" onClick={() => setShowResume(false)}>
                      <X className="w-6 h-6" />
                    </button>
                    <div
                      className="w-full flex justify-center items-center"
                      style={{ aspectRatio: '8.5/11', maxHeight: '80vh', overflow: 'hidden' }}
                    >
                      <img
                        src={resumeImg}
                        alt="Resume"
                        className="object-contain w-full h-full rounded-lg"
                        style={{ maxHeight: '80vh', maxWidth: '100%' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
