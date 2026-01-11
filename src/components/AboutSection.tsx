import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Briefcase, MapPin } from "lucide-react";

const stats = [
  { label: "Years Experience", value: "2+", icon: Briefcase },
  { label: "Projects Completed", value: "50+", icon: Award },
  { label: "Certifications", value: "3", icon: GraduationCap },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            About Me
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            Get to Know <span className="gradient-text">Me Better</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass p-8 rounded-2xl hover-glow">
              <h3 className="font-display text-2xl font-semibold mb-4">
                A Passionate Tech Enthusiast
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                I'm an able, enthusiastic, skilled and reliable computer technician 
                with a passion for solving complex technical challenges. My experience 
                spans from diagnosing hardware issues to developing modern web applications.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With a strong work ethic and a logical, systematic approach, I've 
                helped numerous clients resolve their technical issues while building 
                long-term relationships based on trust and quality service.
              </p>

              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Kinniya, Trincomalee, Sri Lanka</span>
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="glass p-6 rounded-xl flex items-center gap-4 hover-glow"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <div className="font-display text-3xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education & Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <div className="glass p-8 rounded-2xl hover-glow">
            <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Education
            </h3>
            <div className="space-y-4">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-medium">G.C.E O/L</h4>
                <p className="text-muted-foreground text-sm">T/Kinniya Central College</p>
                <p className="text-primary text-sm">2019</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl hover-glow">
            <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              Certifications
            </h3>
            <div className="space-y-4">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-medium">NVQ Level 3 & 4</h4>
                <p className="text-muted-foreground text-sm">National Vocational Qualification</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-medium">Diploma in Computer Hardware</h4>
                <p className="text-muted-foreground text-sm">Computer Hardware Technician</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
