import {
  Droplets,
  FlaskConical,
  Hand,
  ShieldCheck,
  Truck,
  Users,
  Wheat,
} from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const reasons = [
  {
    id: 1,
    icon: Truck,
    title: "Farm to Home Delivery",
    description:
      "Fresh ghee packed and shipped directly from our farm in Haryana to your doorstep across India. No middlemen, just pure goodness.",
  },
  {
    id: 2,
    icon: FlaskConical,
    title: "Authentic & Lab-Tested",
    description:
      "Every batch is tested in FSSAI-certified labs to ensure purity, quality, and safety. You deserve nothing less than the best.",
  },
  {
    id: 3,
    icon: Users,
    title: "Trusted by Families",
    description:
      "Over 5,000+ families across India trust Amrit Veda Ghee for their daily cooking and holistic wellness routines.",
  },
];

const badges = [
  { icon: ShieldCheck, label: "100% Pure" },
  { icon: Wheat, label: "Bilona Process" },
  { icon: Droplets, label: "A2 Milk" },
  { icon: Hand, label: "Handcrafted" },
];

export default function WhyChooseSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="why-us"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
      className="py-20 lg:py-28 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gold" />
            <span className="font-sans text-sm font-semibold text-gold-deep tracking-widest uppercase">
              Why Choose Us
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark mb-4">
            The Amrit Veda Promise
          </h2>
          <p className="font-sans text-brown-body max-w-xl mx-auto text-base lg:text-lg">
            We don’t just sell ghee — we deliver a tradition of trust, purity,
            and care passed down for generations.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              data-ocid={`why.item.${reason.id}`}
              className="group text-center"
            >
              <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center mx-auto mb-5 shadow-gold group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-brown-dark mb-3">
                {reason.title}
              </h3>
              <p className="font-sans text-brown-body leading-relaxed text-sm lg:text-base">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white border border-border rounded-2xl px-6 py-4 card-shadow hover:shadow-gold transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className="font-sans text-sm font-semibold text-brown-dark">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
