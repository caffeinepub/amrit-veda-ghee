import { Star } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "../hooks/useInView";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    city: "Delhi",
    rating: 5,
    review:
      "Finally found the real taste of desi ghee! My kids love it and I trust every drop. The aroma when you open the jar is absolutely divine. Nothing like what you get in stores!",
    initial: "P",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: 2,
    name: "Ramesh Patel",
    city: "Ahmedabad",
    rating: 5,
    review:
      "Pure aroma, golden color, and the bilona process makes all the difference. Highly recommended! You can taste the quality difference from the very first spoon.",
    initial: "R",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    id: 3,
    name: "Sunita Devi",
    city: "Jaipur",
    rating: 5,
    review:
      "I have been using this for 6 months. My family's health has improved visibly. Bahut achha ghee hai! My husband's digestion has improved and we all feel more energetic.",
    initial: "S",
    color: "bg-rose-100 text-rose-700",
  },
  {
    id: 4,
    name: "Arjun Nair",
    city: "Bangalore",
    rating: 4,
    review:
      "Excellent quality. You can smell the purity as soon as you open the jar. The granular texture proves it's made the traditional way. Will order again without hesitation.",
    initial: "A",
    color: "bg-blue-100 text-blue-700",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${star <= rating ? "fill-gold text-gold" : "fill-muted text-muted"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { ref, inView } = useInView();

  return (
    <section
      id="reviews"
      ref={ref as unknown as React.LegacyRef<HTMLElement>}
      className="py-20 lg:py-28 bg-beige"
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
              Customer Reviews
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark mb-4">
            What Our Families Say
          </h2>
          <p className="font-sans text-brown-body max-w-xl mx-auto text-base lg:text-lg">
            Join thousands of happy families across India who have made Amrit
            Veda Ghee a part of their daily lives.
          </p>
          <div className="inline-flex items-center gap-3 mt-6 bg-white border border-border rounded-full px-6 py-3 card-shadow">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-serif text-xl font-bold text-brown-dark">
              4.9/5
            </span>
            <span className="font-sans text-sm text-brown-body">
              from 1,200+ reviews
            </span>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-ocid={`reviews.item.${review.id}`}
              className="bg-white rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              <div className="font-serif text-5xl text-gold/30 leading-none mb-2">
                “
              </div>
              <p className="font-sans text-sm text-brown-body leading-relaxed mb-5">
                {review.review}
              </p>
              <StarRating rating={review.rating} />
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg font-bold flex-shrink-0 ${review.color}`}
                >
                  {review.initial}
                </div>
                <div>
                  <div className="font-sans text-sm font-semibold text-brown-dark">
                    {review.name}
                  </div>
                  <div className="font-sans text-xs text-brown-body">
                    {review.city}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
