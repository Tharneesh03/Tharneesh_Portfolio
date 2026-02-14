import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FaReact, FaNodeJs, FaPython, FaJs, FaHtml5, FaCss3Alt, FaAws, FaGit, FaDatabase, FaCode } from 'react-icons/fa';
import { SiMongodb, SiMysql, SiTailwindcss, SiFlask, SiPostgresql, SiVercel } from 'react-icons/si';


interface SkillRowProps {
  title: string;
  skills: { name: string; level: number }[];
  delay?: number;
}

const iconMap: { [key: string]: JSX.Element } = {
  'React.js': <FaReact className="text-sky-400" />,
  'Node.js': <FaNodeJs className="text-green-600" />,
  'Python': <FaPython className="text-yellow-400" />,
  'JavaScript': <FaJs className="text-yellow-300" />,
  'HTML5': <FaHtml5 className="text-orange-500" />,
  'CSS3': <FaCss3Alt className="text-blue-500" />,
  'Tailwind CSS': <SiTailwindcss className="text-cyan-400" />,
  'AWS': <FaAws className="text-orange-400" />,
  'MongoDB': <SiMongodb className="text-green-500" />,
  'MySQL': <SiMysql className="text-blue-600" />,
  'Flask': <SiFlask className="text-gray-600" />,
  'PostgreSQL': <SiPostgresql className="text-blue-800" />,
  'VS Code': <FaCode className="text-blue-400" />,
  'Git': <FaGit className="text-red-500" />,
  'REST APIs': <FaDatabase className="text-gray-400" />,
  'Express.js': <FaNodeJs className="text-green-700" />,
  'Vercel': <SiVercel className="text-black" />,
};

const SkillRow = ({ title, skills, delay = 0 }: SkillRowProps) => {
  const ref = useRef(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="mb-10"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl md:text-2xl text-foreground">{title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 bg-secondary rounded-full hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-secondary rounded-full hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div ref={scrollRef} className="row-scroll">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: delay + index * 0.1 }}
            whileHover={{ scale: 1.08, zIndex: 10 }}
            className="flex-shrink-0 w-48 bg-card rounded-lg p-4 border border-border netflix-card"
          >
            <div className="flex items-center gap-2 mb-2">
              {iconMap[skill.name] && (
                <span className="text-2xl">{iconMap[skill.name]}</span>
              )}
              <h4 className="text-foreground font-medium">{skill.name}</h4>
            </div>
            {/* Progress bar removed */}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend Skills",
      skills: [
        { name: "React.js", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "Tailwind CSS", level: 75 },
      ]
    },
    {
      title: "Backend Skills",
      skills: [
        { name: "Node.js", level: 75 },
        { name: "Flask", level: 80 },
        { name: "Express.js", level: 70 },
        { name: "Python", level: 85 },
        { name: "REST APIs", level: 80 },
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "MySQL", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "PostgreSQL", level: 70 },
        { name: "AWS", level: 50 },
        { name: "VS Code", level: 90 },
        { name: "Git", level: 75 },
      ]
    }
  ];

  return (
    <>
      <section id="skills" className="py-20 md:py-32 bg-secondary/20" ref={ref}>
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
              My <span className="text-primary">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </motion.div>

          {skillCategories.map((category, index) => (
            <SkillRow
              key={category.title}
              title={category.title}
              skills={category.skills}
              delay={index * 0.15}
            />
          ))}
        </div>
      </section>

    </>
  );
};

export default SkillsSection;
