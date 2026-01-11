import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Cpu, Globe, Wrench, Shield, Zap } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "PC Repair & Maintenance",
    description:
      "Complete hardware diagnostics, repairs, and routine maintenance to keep your systems running smoothly.",
  },
  {
    icon: Cpu,
    title: "Hardware Troubleshooting",
    description:
      "Expert diagnosis and resolution of complex hardware issues including motherboard, RAM, and storage problems.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive websites using the latest technologies including React, HTML5, CSS3, and JavaScript.",
  },
  {
    icon: Wrench,
    title: "System Installation",
    description:
      "Complete OS installation, software setup, and system configuration for optimal performance.",
  },
  {
    icon: Shield,
    title: "Data Recovery",
    description:
      "Professional data recovery services from damaged or corrupted storage devices.",
  },
  {
    icon: Zap,
    title: "Network Setup",
    description:
      "Home and small business network installation, configuration, and troubleshooting.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-20 md:py-32 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            What I Do
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-2">
            My <span className="gradient-text">Services</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="glass p-8 rounded-2xl hover-glow group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
