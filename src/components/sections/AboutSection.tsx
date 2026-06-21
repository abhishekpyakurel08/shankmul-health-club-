import { motion } from "framer-motion";
import { Award, Users, Target, History } from "lucide-react";
import aboutData from "@/data/aboutData.json";

type IconName = "Target" | "Users" | "History" | "Award";
const iconMap: Record<IconName, React.ElementType> = {
  Target,
  Users,
  History,
  Award,
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="badge badge-secondary mb-4 p-4 text-xs">
            Our Story
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-slate-900">
            More Than Just A Gym
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            {aboutData.tagline} Shankhamul Health Club & Fitness Centre was
            founded to empower the community of Kathmandu through health and
            fitness.
          </p>
          <p className="text-slate-500 text-base italic mt-4">
            &ldquo;{aboutData.quote}&rdquo;
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-stretch mb-32">
          <div className="space-y-10">
            {aboutData.pillars.map((item, i) => {
              const Icon = iconMap[item.icon as IconName] || Award;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  className="flex gap-6 group"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl bg-${item.color}/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500`}
                  >
                    <Icon className={`text-${item.color}`} size={28} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-3">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-center w-full h-full min-h-[360px] sm:min-h-[420px] md:min-h-[520px] lg:min-h-[600px]">
            <img
              src={aboutData.storyImage.src}
              alt={aboutData.storyImage.alt}
              className="rounded-[2.5rem] shadow-2xl w-full h-[360px] sm:h-[420px] md:h-[520px] lg:h-[600px] object-contain"
            />
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Why Choose Shankhamul?
            </h2>
            <p className="text-slate-600">
              We invest in the best so you can be your best.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="daisy-card group"
              >
                <div className="daisy-card-body bg-slate-50 hover:bg-brand-orange/5 transition-colors">
                  <Award
                    className="text-brand-orange mb-2 group-hover:scale-110 transition-transform"
                    size={32}
                  />
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
