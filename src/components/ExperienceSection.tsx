import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Briefcase } from "lucide-react";

interface TimelineItem {
  type: "education" | "certification";
  title: string;
  subtitle: string;
  date: string;
  description?: string;
}

const timelineData: TimelineItem[] = [
  {
    type: "education",
    title: "B.E. Computer Science Engineering",
    subtitle: "Kongu Engineering College",
    date: "2024 - 2027",
    description: "Currently pursuing with CGPA 6.64",
  },
  {
    type: "education",
    title: "Diploma in Computer Technology",
    subtitle: "Kongu Polytechnic College",
    date: "2021 - 2024",
    description: "Completed with 88%",
  },
  {
    type: "education",
    title: "SSLC",
    subtitle: "Geethaanjali All India Senior Secondary School",
    date: "2020 - 2021",
    description: "Completed with 60.8%",
  },
  {
    type: "certification",
    title: "MongoDB Associate Developer",
    subtitle: "MongoDB",
    date: "May 2025",
  },
  {
    type: "certification",
    title: "Oracle APEX Cloud Developer",
    subtitle: "Oracle",
    date: "May 2025",
  },
];

const ExperienceSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 md:py-32 bg-secondary/20"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
            Education
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full" />
        </motion.div>

        {/* Education Timeline */}
        <div className="flex justify-center">
          <div className="w-full lg:w-2/3">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display text-2xl text-foreground mb-8 flex items-center gap-3"
            >
              <GraduationCap className="w-6 h-6 text-primary" />
              Education
            </motion.h3>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
              {timelineData
                .filter((item) => item.type === "education")
                .map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                    className="relative pl-12 pb-10 last:pb-0"
                  >
                    {/* Dot */}
                    <div className="absolute left-2 top-1 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                    <div className="bg-card rounded-lg p-5 border border-border hover:border-primary/50 transition-colors">
                      <span className="text-xs text-primary font-medium">{item.date}</span>
                      <h4 className="font-display text-lg text-foreground mt-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.subtitle}</p>
                      {item.description && (
                        <p className="text-muted-foreground text-sm mt-2">{item.description}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        </div>

        {/* Training & Courses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12"
        >
          <h3 className="font-display text-2xl text-foreground mb-6 flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-primary" />
            Training & Courses
          </h3>

          <div className="space-y-3">
            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="text-foreground text-sm">
                PCB Designing Course
              </p>
              <p className="text-muted-foreground text-xs">
                Tamil Nadu Skill Development Corporation (TNSDC) • 2023
              </p>
            </div>

            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="text-foreground text-sm">
                Data Entry Operator Course
              </p>
              <p className="text-muted-foreground text-xs">
                Kongu Polytechnic College • 2023
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;