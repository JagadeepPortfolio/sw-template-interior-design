import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import MaskReveal from "@/components/MaskReveal";

const WHATSAPP_LINK =
  "https://wa.me/919876543210?text=" +
  encodeURIComponent("Hi, I'd like to know more about your interior design services.");

const servicesList = [
  {
    name: "Full Home Interiors",
    desc: "Complete turnkey interior design from concept to completion. We handle design, materials, contractors, and project management — you get the keys to a finished home.",
    details: "Best for: New flats (2BHK, 3BHK, 4BHK), villas",
    timeline: "45–90 days",
    price: "Starts at ₹800/sqft",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=80",
  },
  {
    name: "Modular Kitchen Design",
    desc: "Custom-designed kitchens engineered for Indian cooking — deep sink placement, chimney integration, masala rack planning, and countertop materials that survive turmeric.",
    details: "Best for: New homes, kitchen renovations",
    timeline: "20–30 days",
    price: null,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80",
  },
  {
    name: "Living & Dining Rooms",
    desc: "Statement spaces that set the tone for your entire home. Seating layouts, TV unit design, dining configuration, lighting plans, and accent walls.",
    details: "Best for: Main living areas",
    timeline: "15–25 days",
    price: null,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=80",
  },
  {
    name: "Bedroom & Wardrobe Design",
    desc: "Sleep-focused spaces with custom wardrobes, storage optimization, lighting moods (reading, ambient, accent), and material palettes that feel restful.",
    details: "Best for: Master bedrooms, kids rooms, guest rooms",
    timeline: "15–20 days",
    price: null,
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=700&q=80",
  },
  {
    name: "Bathroom Design",
    desc: "Wet area design with waterproofing coordination, fixture selection, vanity design, and shower enclosure planning. Italian tile sourcing included.",
    details: "Best for: Master bath, common bath, powder rooms",
    timeline: "10–15 days",
    price: null,
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=700&q=80",
  },
  {
    name: "Office & Workspace Interiors",
    desc: "Workspaces designed for productivity — cabin layouts, conference rooms, reception areas, breakout zones, and IT infrastructure integration.",
    details: "Best for: Corporate offices, co-working, home offices",
    timeline: "30–60 days",
    price: null,
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=700&q=80",
  },
  {
    name: "Commercial Interiors",
    desc: "Restaurants, retail shops, clinics, salons — spaces designed to convert footfall into revenue. Branding integration, customer flow, and compliance handled.",
    details: "Best for: Restaurants, retail, hospitality",
    timeline: "30–75 days",
    price: null,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=80",
  },
  {
    name: "Design Consultation",
    desc: "Not ready for a full project? Start with a 90-minute consultation. Walk away with space planning ideas, material recommendations, and a rough budget estimate.",
    details: "Best for: Early-stage planning, second opinions",
    timeline: "90 minutes",
    price: "₹2,500 (adjustable against project)",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80",
  },
];

export const metadata = {
  title: "Interior Design Services | Verso Design Studio — Hyderabad",
  description:
    "Full home interiors, modular kitchens, living rooms, bedrooms, bathrooms, office & commercial interiors in Gachibowli, Hyderabad. Starting ₹800/sqft.",
};

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">Services</p>
            <h1 className="mb-6 max-w-xl">
              Everything Between <em>Walls</em>
            </h1>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg">
              From a single room refresh to a ground-up villa — we design, we
              build, we deliver.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services List */}
      <section className="pb-16 lg:pb-24">
        <div className="container">
          <div className="space-y-0">
            {servicesList.map((service, i) => (
              <ScrollReveal key={service.name} delay={i * 80}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-10 lg:py-14 border-b border-border-copper ${i === 0 ? "border-t" : ""}`}>
                  {/* Image — alternating sides */}
                  <div className={`lg:col-span-4 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <MaskReveal delay={i * 100 + 200}>
                      <div className="aspect-[4/3] rounded-sm overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </MaskReveal>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-8 flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <h2 className="font-display text-cream text-[var(--text-subsection)] mb-4">
                      {service.name}
                    </h2>
                    <p className="text-text-secondary text-[var(--text-body)] leading-relaxed mb-4 max-w-xl">
                      {service.desc}
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      <span className="text-text-muted">{service.details}</span>
                      <span className="text-copper">
                        Timeline: {service.timeline}
                      </span>
                      {service.price && (
                        <span className="text-patina-light">{service.price}</span>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-accent section-border-top">
        <div className="container text-center">
          <ScrollReveal>
            <h2 className="mb-4">
              Not Sure Where to <em>Start?</em>
            </h2>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-md mx-auto mb-8">
              Book a free 30-minute call. We&apos;ll help you figure out scope,
              budget, and timeline — no obligations.
            </p>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book a Free Consultation
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
