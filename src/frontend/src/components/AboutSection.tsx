import { Heart, Leaf, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

export default function AboutSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="our-story"
      className="py-20 lg:py-28 bg-cream"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-gold" />
          <span className="font-sans text-sm font-semibold text-gold-deep tracking-widest uppercase">
            Our Heritage
          </span>
          <div className="h-px w-12 bg-gold" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark leading-tight mb-6">
              A Story of Purity
              <span className="block text-gold">&amp; Tradition</span>
            </h2>
            <p className="font-sans text-brown-body leading-relaxed mb-5 text-base lg:text-lg">
              Nestled in the heartland of rural Haryana, Amrit Veda Ghee is born
              from generations of wisdom. Our journey begins before sunrise,
              when our farmers tend to their beloved
              <span className="text-brown-dark font-medium">
                {" "}
                indigenous Gir and Sahiwal cows
              </span>{" "}
              — creatures raised with love, grazing freely on natural grass and
              herbs.
            </p>
            <p className="font-sans text-brown-body leading-relaxed mb-5 text-base lg:text-lg">
              We follow the ancient{" "}
              <span className="text-brown-dark font-medium">Bilona method</span>{" "}
              — where fresh A2 milk is curdled, hand-churned using a wooden
              beater, and slowly simmered over a gentle flame. No shortcuts. No
              machines. No chemicals. Just the same process our grandmothers
              trusted.
            </p>
            <p className="font-sans text-brown-body leading-relaxed mb-8 text-base lg:text-lg">
              The result is a ghee so pure, so fragrant, and so golden — you can
              taste the difference in every drop. From our village to your
              kitchen — with love.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Leaf, text: "Natural Grass-Fed Cows" },
                { icon: Sun, text: "Chemical-Free Process" },
                { icon: Heart, text: "Made with Love" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 bg-beige px-4 py-2 rounded-full border border-border"
                >
                  <Icon className="w-4 h-4 text-gold" />
                  <span className="font-sans text-sm font-medium text-brown-dark">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden card-shadow">
              <img
                src="/assets/generated/about-cows.dim_800x600.jpg"
                alt="Our indigenous desi cows grazing in the village"
                className="w-full h-80 lg:h-[480px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/30 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 w-44 h-44 lg:w-52 lg:h-52 rounded-2xl overflow-hidden border-4 border-white card-shadow"
            >
              <img
                src="/assets/generated/bilona-method.dim_800x600.jpg"
                alt="Traditional bilona method"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute top-6 -right-4 lg:-right-8 bg-white rounded-2xl p-4 card-shadow border border-border"
            >
              <div className="text-center">
                <div className="font-serif text-3xl font-bold text-gold">
                  25+
                </div>
                <div className="font-sans text-xs text-brown-body font-medium">
                  Years of
                  <br />
                  Heritage
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
