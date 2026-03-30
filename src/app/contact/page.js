import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Verso Design Studio — Interior Design Consultation Hyderabad",
  description:
    "Book a free interior design consultation with Verso Design Studio in Gachibowli, Hyderabad. Call +91 98765 43210 or visit our studio.",
};

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">Get In Touch</p>
            <h1 className="mb-6 max-w-xl">
              Every Great Space Starts With a <em>Conversation</em>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="pb-16 lg:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <ScrollReveal>
                <div className="space-y-8">
                  {/* Phone */}
                  <div>
                    <h3 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-3">
                      Phone & WhatsApp
                    </h3>
                    <a
                      href="tel:+919876543210"
                      className="text-cream text-xl lg:text-2xl font-display hover:text-copper transition-colors duration-300"
                    >
                      +91 98765 43210
                    </a>
                  </div>

                  {/* Email */}
                  <div>
                    <h3 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-3">
                      Email
                    </h3>
                    <a
                      href="mailto:hello@versodesignstudio.in"
                      className="text-cream text-lg hover:text-copper transition-colors duration-300"
                    >
                      hello@versodesignstudio.in
                    </a>
                  </div>

                  {/* Address */}
                  <div>
                    <h3 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-3">
                      Studio
                    </h3>
                    <address className="not-italic text-text-secondary leading-relaxed">
                      2nd Floor, Skyview Towers,
                      <br />
                      Gachibowli, Hyderabad 500032
                    </address>
                  </div>

                  {/* Hours */}
                  <div>
                    <h3 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-3">
                      Studio Hours
                    </h3>
                    <p className="text-text-secondary">
                      Monday – Saturday, 10:00 AM – 7:00 PM
                    </p>
                  </div>

                  {/* Social */}
                  <div>
                    <h3 className="font-accent text-xs tracking-[0.12em] uppercase text-copper mb-3">
                      Follow Us
                    </h3>
                    <a
                      href="https://www.instagram.com/versodesignstudio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-copper transition-colors duration-300"
                    >
                      Instagram →
                    </a>
                  </div>

                  {/* Quick WhatsApp */}
                  <a
                    href="https://wa.me/919876543210?text=Hi%2C%20I%E2%80%99d%20like%20to%20book%20a%20consultation."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Contact Form */}
            <ScrollReveal delay={200}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="section-border-top">
        <div className="w-full h-[400px] lg:h-[500px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30460.6!2d78.34!3d17.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93!2sGachibowli!5e0!3m2!1sen!2sin!4v1"
            className="w-full h-full border-0 invert brightness-[0.85] contrast-[1.2]"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Verso Design Studio — Gachibowli, Hyderabad"
          />
        </div>
      </section>

      {/* FAQ Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How much does interior design cost in Hyderabad?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Interior design costs in Hyderabad typically range from ₹800 to ₹2,500 per square foot, depending on material quality and scope. A 3BHK apartment interior usually costs between ₹8-15 lakhs for a complete turnkey project.",
                },
              },
              {
                "@type": "Question",
                name: "How long does a full home interior project take?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A standard 2-3BHK apartment interior takes 45-90 days from design approval to handover. Villas and larger projects may take 90-120 days.",
                },
              },
              {
                "@type": "Question",
                name: "Do you handle modular kitchen design in Gachibowli?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, modular kitchen design is one of our core services. We design kitchens specifically for Indian cooking with proper chimney placement, deep sinks, masala storage, and durable countertops. Kitchen projects typically take 20-30 days.",
                },
              },
              {
                "@type": "Question",
                name: "Can I see 3D renders before the project starts?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Absolutely. Every Verso project includes detailed 3D walkthroughs of every room before construction begins.",
                },
              },
              {
                "@type": "Question",
                name: "What areas in Hyderabad do you serve?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We primarily serve Gachibowli, HITEC City, Kondapur, Madhapur, Manikonda, Jubilee Hills, Banjara Hills, and surrounding areas in Western Hyderabad.",
                },
              },
              {
                "@type": "Question",
                name: "What warranty do you provide?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "All Verso projects come with a 1-year comprehensive warranty covering workmanship and material defects. Modular furniture carries a 5-year warranty from the manufacturer.",
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}
