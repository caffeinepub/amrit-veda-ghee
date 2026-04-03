import { MessageCircle, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function OrderSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="order"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.96 0.02 82)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 50%, oklch(0.72 0.12 74 / 0.2) 0%, transparent 60%)",
        }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative max-w-sm mx-auto">
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl scale-90" />
              <img
                src="/assets/generated/product-jar-1.dim_600x600.jpg"
                alt="Amrit Veda Ghee Glass Jar"
                className="relative w-full rounded-3xl card-shadow"
                loading="lazy"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-gold" />
              <span className="font-sans text-sm font-semibold text-gold-deep tracking-widest uppercase">
                Order Fresh
              </span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark leading-tight mb-5">
              Order Fresh Ghee
              <br />
              <span className="text-gold">Directly to Your Home</span>
            </h2>
            <p className="font-sans text-brown-body text-base lg:text-lg mb-8 leading-relaxed">
              Skip the supermarket and get farm-fresh A2 ghee delivered right to
              your doorstep. Simple WhatsApp ordering — just one message away.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Truck, text: "Fast Delivery" },
                { icon: MessageCircle, text: "Easy WhatsApp" },
                { icon: Package, text: "No Minimum Order" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-white border border-border flex items-center justify-center mx-auto mb-2 card-shadow">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-sans text-xs font-medium text-brown-dark">
                    {text}
                  </span>
                </div>
              ))}
            </div>
            <p className="font-sans text-sm text-brown-body mb-6">
              📦 Fast delivery within <strong>3–5 business days</strong> | 🌍
              All across India
            </p>
            <a
              href="https://wa.me/919876543210?text=Hello%2C%20I%20want%20to%20order%20Amrit%20Veda%20Ghee"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-3 px-8 py-4 rounded-full text-lg font-sans font-semibold hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
              data-ocid="order.primary_button"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Order on WhatsApp
            </a>
            <p className="font-sans text-sm text-brown-body mt-4">
              📞 Call/WhatsApp:{" "}
              <a
                href="tel:+919876543210"
                className="text-gold-deep font-semibold hover:underline"
                data-ocid="order.link"
              >
                +91 98765 43210
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
