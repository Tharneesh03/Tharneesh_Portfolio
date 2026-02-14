import { motion, useInView } from 'framer-motion'; // Fixed import
import { useRef } from 'react';
import { User, MapPin, Mail, Phone } from 'lucide-react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    "React.js", "Node.js", "Python", "JavaScript", 
    "Flask", "MongoDB", "MySQL", "Machine Learning",
    "HTML/CSS", "AWS", "XGBoost", "scikit-learn"
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative" ref={ref}>
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full" />

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-card rounded-lg p-8 border border-border shadow-lg">
              <div className="flex gap-6 mb-6 items-start">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mt-1">
                  <User className="w-6 h-6 text-primary" />
                </div>
                <div className="flex flex-col gap-3 flex-1">
                  <p className="text-base text-muted-foreground">
                    Motivated Computer Science Engineering student with strong programming skills in Java, C, Python, and JavaScript. Experienced in developing responsive web applications using React.js, Node.js, databases, and AWS through academic projects. Quick learner with strong problem-solving abilities, eager to contribute and grow in the technology industry.
                  </p>
                  <span className="flex items-center gap-2 font-semibold"><Mail className="w-5 h-5 text-primary" />tharneehraja03@gmail.com</span>
                  <span className="flex items-center gap-2 text-muted-foreground"><Phone className="w-5 h-5 text-primary" />+91 9043806979</span>
                </div>
              </div>
              {/* ...removed Download Resume and LeetCode Profile buttons as requested... */}
            </div>
          </motion.div>

          {/* Skills Tags */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Tech Stack section removed as requested */}

            <div className="mt-8 p-6 bg-secondary/50 rounded-lg border border-border">
              <h4 className="font-display text-xl text-foreground mb-3">Interests</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Cloud Computing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Frontend Development
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Database Management System
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  UI/UX Design
                </li>
              </ul>
            </div>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
