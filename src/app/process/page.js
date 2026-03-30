import ScrollReveal from "@/components/ScrollReveal";

const steps = [
  {
    num: "01",
    title: "Discovery Call",
    desc: "A 30-minute call to understand your space, lifestyle, and budget. We discuss floor plans, inspiration, and timelines. No commitment required.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
  },
  {
    num: "02",
    title: "Site Visit & Measurement",
    desc: "Our team visits your space for precise measurements, photos, and a structural assessment. We note electrical points, plumbing lines, and any constraints.",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
  },
  {
    num: "03",
    title: "Concept & 3D Renders",
    desc: "We create a complete design concept — mood boards, material palettes, 3D walkthroughs of every room. You see your home before a single nail is hammered.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
  },
  {
    num: "04",
    title: "Costing & Approval",
    desc: "Detailed room-wise costing with material specifications. No hidden charges. We finalize scope, timeline, and payment milestones before work begins.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    num: "05",
    title: "Execution & Site Management",
    desc: "Our project managers coordinate contractors, deliveries, and quality checks daily. You receive weekly photo updates and milestone reports.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
  {
    num: "06",
    title: "Handover & Walkthrough",
    desc: "Final deep-clean, quality inspection, and a room-by-room walkthrough with you. We hand over maintenance guides and a 1-year warranty card.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  },
];

export const metadata = {
  title: "Our Process | Verso Design Studio — How We Work",
  description:
    "Six clear steps from first call to final walkthrough. Transparent interior design process with 3D renders, detailed costing, and weekly updates.",
};

export default function Process() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">How We Work</p>
            <h1 className="mb-6 max-w-xl">
              No Surprises. Just Good <em>Design.</em>
            </h1>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg">
              Six clear steps from first call to final walkthrough. You always
              know where your project stands.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-16 lg:pb-24">
        <div className="container max-w-4xl">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[1px] bg-border-copper lg:-translate-x-[0.5px]" />

            {steps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 120}>
                <div className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 lg:mb-20 last:mb-0`}>
                  {/* Dot on timeline */}
                  <div className="absolute left-4 lg:left-1/2 top-2 w-2.5 h-2.5 rounded-full bg-copper -translate-x-1/2 z-10 ring-4 ring-surface-primary" />

                  {/* Content — alternates sides */}
                  <div className={`pl-12 lg:pl-0 ${i % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:order-2 lg:pl-16"}`}>
                    <span className="font-accent text-copper text-sm font-medium">
                      Step {step.num}
                    </span>
                    <h2 className="font-display text-cream text-[var(--text-subsection)] mt-2 mb-4">
                      {step.title}
                    </h2>
                    <p className="text-text-secondary leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Image */}
                  <div className={`pl-12 lg:pl-0 ${i % 2 === 0 ? "lg:order-2 lg:pl-16" : "lg:pr-16"}`}>
                    <div className="aspect-[4/3] rounded-sm overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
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
              Ready to Start <em>Step One?</em>
            </h2>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-md mx-auto mb-8">
              A 30-minute discovery call. Free, no obligations, just ideas.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%E2%80%99d%20like%20to%20start%20with%20a%20discovery%20call."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book Your Discovery Call
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
