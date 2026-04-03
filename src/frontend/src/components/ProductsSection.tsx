import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const products = [
  {
    id: 1,
    size: "250ml",
    price: "₹399",
    originalPrice: "₹449",
    popular: false,
  },
  { id: 2, size: "500ml", price: "₹699", originalPrice: "₹799", popular: true },
  {
    id: 3,
    size: "1 Litre",
    price: "₹1299",
    originalPrice: "₹1499",
    popular: false,
  },
];

const featureBadges = [
  "100% Pure",
  "A2 Milk",
  "Handmade",
  "No Preservatives",
  "Lab Tested",
  "Bilona Method",
];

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

export default function ProductsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="products"
      className="py-20 lg:py-28 bg-beige"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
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
              Our Products
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark mb-4">
            Pure Goodness in Every Jar
          </h2>
          <p className="font-sans text-brown-body max-w-xl mx-auto text-base lg:text-lg">
            Handcrafted in small batches to ensure freshness and quality in
            every drop.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {featureBadges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 bg-white border border-border px-4 py-1.5 rounded-full card-shadow"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              <span className="font-sans text-xs font-semibold text-brown-dark">
                {badge}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              data-ocid={`products.item.${product.id}`}
              className="relative bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 group"
            >
              {product.popular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="gold-gradient text-brown-dark border-0 font-sans font-semibold text-xs px-3">
                    Best Seller
                  </Badge>
                </div>
              )}
              <div className="relative bg-beige h-64 flex items-center justify-center overflow-hidden">
                <img
                  src="/assets/generated/product-jar-1.dim_600x600.jpg"
                  alt={`Amrit Veda A2 Ghee - ${product.size}`}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-brown-dark mb-1">
                  Amrit Veda A2 Ghee
                </h3>
                <p className="font-sans text-sm text-brown-body mb-4 font-medium">
                  Glass Jar — {product.size}
                </p>
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="font-serif text-2xl font-bold text-gold">
                    {product.price}
                  </span>
                  <span className="font-sans text-sm text-brown-body line-through">
                    {product.originalPrice}
                  </span>
                </div>
                <a
                  href={`https://wa.me/919876543210?text=Hello%2C%20I%20want%20to%20order%20Amrit%20Veda%20Ghee%20${encodeURIComponent(product.size)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full flex items-center justify-center gap-2 py-3 rounded-xl font-sans text-sm font-semibold transition-all duration-200 hover:shadow-gold hover:-translate-y-0.5"
                  data-ocid={`products.primary_button.${product.id}`}
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
