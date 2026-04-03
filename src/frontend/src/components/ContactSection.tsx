import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInView } from "../hooks/useInView";
import { useSubmitInquiry } from "../hooks/useQueries";

const socialLinks = [
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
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

export default function ContactSection() {
  const { ref, inView } = useInView();
  const submitInquiry = useSubmitInquiry();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({ name: "", phone: "", message: "" });

  const validate = () => {
    const newErrors = { name: "", phone: "", message: "" };
    let valid = true;
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
      valid = false;
    }
    if (
      !form.phone.trim() ||
      !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))
    ) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
      valid = false;
    }
    if (!form.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await submitInquiry.mutateAsync(form);
      toast.success("Inquiry sent! We'll contact you soon. 🙏");
      setForm({ name: "", phone: "", message: "" });
      setErrors({ name: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="contact"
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
              Contact Us
            </span>
            <div className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-brown-dark mb-4">
            Get in Touch
          </h2>
          <p className="font-sans text-brown-body max-w-xl mx-auto text-base lg:text-lg">
            Have questions? Want to place a bulk order? We’d love to hear from
            you.
          </p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-serif text-2xl font-semibold text-brown-dark mb-8">
              Reach Out to Us
            </h3>
            <div className="space-y-6 mb-10">
              {[
                {
                  icon: Phone,
                  label: "Phone / WhatsApp",
                  content: (
                    <a
                      href="tel:+919876543210"
                      className="font-sans text-brown-body hover:text-gold transition-colors"
                      data-ocid="contact.link"
                    >
                      +91 98765 43210
                    </a>
                  ),
                },
                {
                  icon: Mail,
                  label: "Email",
                  content: (
                    <a
                      href="mailto:amritveda@gmail.com"
                      className="font-sans text-brown-body hover:text-gold transition-colors"
                      data-ocid="contact.link"
                    >
                      amritveda@gmail.com
                    </a>
                  ),
                },
                {
                  icon: MapPin,
                  label: "Address",
                  content: (
                    <p className="font-sans text-brown-body">
                      Village Haryana, India
                    </p>
                  ),
                },
              ].map(({ icon: Icon, label, content }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center flex-shrink-0 shadow-gold">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-sans font-semibold text-brown-dark mb-0.5">
                      {label}
                    </div>
                    {content}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <h4 className="font-sans font-semibold text-brown-dark mb-4">
                Follow Us
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-12 h-12 rounded-full bg-white border border-border flex items-center justify-center text-brown-body hover:text-gold hover:border-gold hover:shadow-gold transition-all duration-200 card-shadow"
                    data-ocid="contact.link"
                  >
                    {social.icon}
                  </a>
                ))}
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-12 h-12 rounded-full btn-whatsapp flex items-center justify-center transition-all duration-200 hover:shadow-gold"
                  data-ocid="contact.link"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-2xl p-8 card-shadow border border-border"
              data-ocid="contact.modal"
            >
              <h3 className="font-serif text-2xl font-semibold text-brown-dark mb-6">
                Send an Inquiry
              </h3>
              <div className="space-y-5">
                <div>
                  <Label
                    htmlFor="contact-name"
                    className="font-sans text-sm font-medium text-brown-dark mb-1.5 block"
                  >
                    Your Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="font-sans"
                    autoComplete="name"
                    data-ocid="contact.input"
                  />
                  {errors.name && (
                    <p
                      className="font-sans text-xs text-destructive mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="contact-phone"
                    className="font-sans text-sm font-medium text-brown-dark mb-1.5 block"
                  >
                    Mobile Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="font-sans"
                    autoComplete="tel"
                    data-ocid="contact.input"
                  />
                  {errors.phone && (
                    <p
                      className="font-sans text-xs text-destructive mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="contact-message"
                    className="font-sans text-sm font-medium text-brown-dark mb-1.5 block"
                  >
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us what you'd like to order or ask..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="font-sans min-h-[120px] resize-none"
                    data-ocid="contact.textarea"
                  />
                  {errors.message && (
                    <p
                      className="font-sans text-xs text-destructive mt-1"
                      data-ocid="contact.error_state"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  disabled={submitInquiry.isPending}
                  className="w-full gold-gradient text-brown-dark font-sans font-semibold py-3 rounded-xl hover:shadow-gold transition-all duration-200 border-0 hover:bg-transparent"
                  data-ocid="contact.submit_button"
                >
                  {submitInquiry.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Inquiry 🙏"
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
