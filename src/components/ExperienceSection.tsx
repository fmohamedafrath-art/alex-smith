import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Calendar, CheckCircle } from "lucide-react";

const experiences = [
  {
    title: "PC Technician",
    company: "Gbase Technology",
    location: "Trincomalee, Sri Lanka",
    period: "Apr 2023 - Feb 2025",
    achievements: [
      "Trained Junior Technicians, enhancing team efficiency and skill level",
      "Maintained detailed records, ensuring compliance and quality assurance",
      "Worked with senior technician to manage large, complex work projects for corporate clients",
      "Expertly diagnosed and resolved technical issues, boosting customer satisfaction",
      "Provided exceptional customer support, fostering long-term relationships",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 md:py-32 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Work History
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            My <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 rounded-2xl hover-glow"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl font-bold gradient-text">
                    {exp.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                    <Building2 className="h-4 w-4 text-primary" />
                    <span>{exp.company}</span>
                    <span className="text-primary">•</span>
                    <span>{exp.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <div className="space-y-3">
                {exp.achievements.map((achievement, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{achievement}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
