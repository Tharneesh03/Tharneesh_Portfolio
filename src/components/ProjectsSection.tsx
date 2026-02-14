
import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  github?: string;
  features: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "CROP VISION",
    shortDesc: "ML-based Crop, Price & Weather Prediction",
    fullDesc: "A full-stack agricultural prediction system that leverages machine learning to help farmers make informed decisions about crop selection, pricing, and weather conditions.",
    tech: ["React.js", "Flask", "scikit-learn", "XGBoost", "Python"],
    github: "https://github.com/Tharneesh03",
    features: [
      "Crop recommendation based on soil and climate data",
      "Price prediction using historical market data",
      "Weather forecasting integration",
      "Responsive UI with data visualization",
      "Real-world datasets for accurate predictions"
    ]
  },
  {
    id: 2,
    title: "Enhanced Snake Game",
    shortDesc: "Smart Leaderboard with ML Classification",
    fullDesc: "A classic snake game reimagined with modern web technologies and an intelligent leaderboard system that uses machine learning to classify player performance.",
    tech: ["HTML5 Canvas", "JavaScript", "Flask", "SQLite", "Random Forest"],
    github: "https://github.com/Tharneesh03",
    features: [
      "Smooth canvas-based gameplay",
      "Random Forest model for performance classification",
      "Real-time leaderboard updates",
      "Automatic performance feedback",
      "Responsive design for all devices"
    ]
  },
  {
    id: 3,
    title: "Health Insurance Premium",
    shortDesc: "Healthcare Premium Predictor is a web app that calculates BMI and estimates health insurance premiums based on your age, height, and weight.",
    fullDesc: "Healthcare Premium Predictor is a web app that calculates BMI and estimates health insurance premiums based on your age, height, and weight.",
    tech: ["HTML", "CSS(Tailwind)", "JavaScript"],
    github: "https://github.com/Tharneesh03",
    features: [
      "BMI calculation",
      "Premium estimation",
      "Responsive design",
      "User-friendly interface"
    ]
  },
  {
    id: 4,
    title: "Interactive Games",
    shortDesc: "Collection of Browser-based Games",
    fullDesc: "A fun collection of classic games including Stone-Paper-Scissors, Hand Cricket, and more, built with vanilla JavaScript for maximum performance.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/Tharneesh03",
    features: [
      "Stone-Paper-Scissors game",
      "Hand Cricket simulation",
      "Score tracking system",
      "Animated game elements",
      "Mobile-friendly controls"
    ]
  }
];

const ProjectCard = ({ project, onClick }: { project: Project; onClick: () => void }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className="flex-shrink-0 w-72 md:w-80 bg-card rounded-lg overflow-hidden border border-border cursor-pointer group netflix-card"
      onClick={onClick}
    >
      {/* Removed the image/gradient section */}
      <div className="p-4">
        <h3 className="font-display text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{project.shortDesc}</p>
        <div className="flex flex-wrap gap-1">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
              +{project.tech.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-48 bg-gradient-to-br from-primary/40 to-secondary relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-background/50 rounded-full hover:bg-background transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6">
            <h2 className="font-display text-4xl text-foreground">{project.title}</h2>
          </div>
        </div>

        <div className="p-6">
          <p className="text-muted-foreground mb-6">{project.fullDesc}</p>

          <h3 className="font-display text-xl text-foreground mb-3">Key Features</h3>
          <ul className="space-y-2 mb-6">
            {project.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-muted-foreground">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          <h3 className="font-display text-xl text-foreground mb-3">Tech Stack</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1 bg-secondary rounded text-sm text-foreground">
                {t}
              </span>
            ))}
          </div>

          {project.github && (
            <div className="flex gap-3">
              <Button variant="netflix" asChild>
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  View on GitHub
                </a>
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
            My <span className="text-primary">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </div>
        <div className="relative border-l-2 border-primary/40 ml-6">
          {projects.map((project, index) => (
            <div key={project.id} className="mb-10 ml-6 flex flex-col relative">
              {/* Timeline dot */}
              <span className="absolute -left-7 top-4 w-4 h-4 bg-primary rounded-full border-2 border-background z-10" />
              {/* Project Card */}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border border-border rounded-lg p-6 shadow-md transition hover:shadow-lg hover:border-primary cursor-pointer block"
                  style={{ textDecoration: 'none' }}
                >
                  <h3 className="font-display text-xl text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </a>
              ) : (
                <div className="bg-card border border-border rounded-lg p-6 shadow-md">
                  <h3 className="font-display text-xl text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-xs px-2 py-1 bg-secondary rounded text-muted-foreground">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
