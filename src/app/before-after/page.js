import ScrollReveal from "@/components/ScrollReveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const transformations = [
  {
    label: "Kondapur 3BHK Kitchen — Builder-grade to custom walnut modular with island",
    beforeSrc: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800&q=80",
    afterSrc: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
    beforeAlt: "Basic builder-grade kitchen before renovation",
    afterAlt: "Custom dark walnut modular kitchen after renovation by Verso Design Studio",
  },
  {
    label: "Jubilee Hills Villa Living Room — Bare shell to dark luxury lounge with stone accent wall",
    beforeSrc: "https://images.unsplash.com/photo-1585128903994-9788298932a4?w=800&q=80",
    afterSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    beforeAlt: "Empty concrete shell before interior design",
    afterAlt: "Luxury dark living room with stone accent wall designed by Verso Design Studio",
  },
  {
    label: "Manikonda Master Bedroom — Basic white box to warm minimal retreat with cove lighting",
    beforeSrc: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&q=80",
    afterSrc: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    beforeAlt: "Empty basic white bedroom before design",
    afterAlt: "Warm minimal bedroom with cove lighting designed by Verso Design Studio",
  },
  {
    label: "HITEC City Office — Generic corporate space to industrial-modern workspace",
    beforeSrc: "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
    afterSrc: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800&q=80",
    beforeAlt: "Generic office space before redesign",
    afterAlt: "Modern industrial office designed by Verso Design Studio",
  },
];

export const metadata = {
  title: "Before & After | Verso Design Studio — Interior Transformations",
  description:
    "See real before and after interior transformations by Verso Design Studio in Hyderabad. Kitchens, living rooms, bedrooms, and offices.",
};

export default function BeforeAfter() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">Transformations</p>
            <h1 className="mb-6 max-w-xl">
              See What&apos;s <em>Possible</em>
            </h1>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg">
              Same space. Completely different life. Slide to reveal the
              transformation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Sliders */}
      <section className="pb-16 lg:pb-24">
        <div className="container max-w-4xl">
          <div className="space-y-16">
            {transformations.map((t, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <BeforeAfterSlider
                  beforeSrc={t.beforeSrc}
                  afterSrc={t.afterSrc}
                  beforeAlt={t.beforeAlt}
                  afterAlt={t.afterAlt}
                  label={t.label}
                />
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
              Imagine Your Space <em>Transformed</em>
            </h2>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-md mx-auto mb-8">
              Every one of these started with a single conversation.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20saw%20your%20before%20and%20after%20gallery%20and%20I%E2%80%99d%20like%20to%20discuss%20my%20space."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book a Free Consultation
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
