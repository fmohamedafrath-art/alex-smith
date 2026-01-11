import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const hardwareSkills = [
  { name: "PC Diagnostics", level: 95 },
  { name: "Hardware Repair", level: 90 },
  { name: "Motherboard Troubleshooting", level: 85 },
  { name: "Networking", level: 80 },
  { name: "Data Recovery", level: 75 },
];

const webSkills = [
  { name: "HTML5 & CSS3", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 75 },
  { name: "Responsive Design", level: 85 },
  { name: "Git & GitHub", level: 70 },
];

const SkillBar = ({
  skill,
  delay,
  isInView,
}: {
  skill: { name: string; level: number };
  delay: number;
  isInView: boolean;
}) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="font-medium">{skill.name}</span>
      <span className="text-primary">{skill.level}%</span>
    </div>
    <div className="h-2 bg-secondary rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: `${skill.level}%` } : {}}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
      />
    </div>
  </div>
);

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 md:py-32 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            My Expertise
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            Skills & <span className="gradient-text">Abilities</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Hardware Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="font-display text-2xl font-semibold mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xl">
                🔧
              </span>
              Hardware Skills
            </h3>
            {hardwareSkills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                delay={0.3 + index * 0.1}
                isInView={isInView}
              />
            ))}
          </motion.div>

          {/* Web Development Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass p-8 rounded-2xl"
          >
            <h3 className="font-display text-2xl font-semibold mb-8 flex items-center gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-xl">
                💻
              </span>
              Web Development
            </h3>
            {webSkills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                delay={0.5 + index * 0.1}
                isInView={isInView}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
