import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const benefits = [
  {
    id: 1,
    emoji: "🛡️",
    title: "Boosts Immunity",
    description:
      "Packed with fat-soluble vitamins A, D, E & K that strengthen your immune system and protect your family.",
  },
  {
    id: 2,
    emoji: "🌿",
    title: "Improves Digestion",
    description:
      "Contains butyric acid that heals the gut lining, aids digestion, and promotes a healthy microbiome.",
  },
  {
    id: 3,
    emoji: "✨",
    title: "Rich in Nutrients",
    description:
      "Omega-3 fatty acids, antioxidants & conjugated linoleic acid make it a superfood for your daily diet.",
  },
  {
    id: 4,
    emoji: "🍳",
    title: "Good for Daily Cooking",
    description:
      "High smoke point makes it perfect for all Indian cooking methods — from tadka to deep frying.",
  },
];

export default function BenefitsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="benefits"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.935 0.025 78)" }}
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 10% 20%, oklch(0.72 0.12 74 / 0.12) 0%, transparent 50%),
            radial-gradient(circle at 90% 80%, oklch(0.72 0.12 74 / 0.10) 0%, transparent 50%)`,
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="font-sans text-sm font-semibold text-gold-deep tracking-widest uppercase">
              Health Benefits
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark mb-4">
            Nourish Body, Mind &amp; Soul
          </h2>
          <p className="font-sans text-brown-body max-w-xl mx-auto text-base lg:text-lg">
            Our ancestors knew the healing power of pure ghee. Modern science
            now confirms what Ayurveda has always said.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              data-ocid={`benefits.item.${benefit.id}`}
              className="group bg-white rounded-2xl p-7 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border/60 text-center"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {benefit.emoji}
              </div>
              <h3 className="font-serif text-xl font-semibold text-brown-dark mb-3">
                {benefit.title}
              </h3>
              <p className="font-sans text-sm text-brown-body leading-relaxed">
                {benefit.description}
              </p>
              <div className="mt-5 w-10 h-0.5 bg-gold mx-auto rounded-full group-hover:w-16 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
