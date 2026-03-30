import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import MaskReveal from "@/components/MaskReveal";
import Counter from "@/components/Counter";
import TextReveal from "@/components/TextReveal";
import TextFlip from "@/components/TextFlip";
import MagneticButton from "@/components/MagneticButton";
import ParallaxImage from "@/components/ParallaxImage";
import MarqueeStrip from "@/components/MarqueeStrip";
import HorizontalScroll from "@/components/HorizontalScroll";
import HeroReveal from "@/components/HeroReveal";

const WHATSAPP_LINK =
  "https://wa.me/919876543210?text=" +
  encodeURIComponent("Hi, I'm interested in interior design services for my home.");

const featuredProjects = [
  {
    name: "The Horizon Residence",
    tag: "3BHK · Kondapur",
    desc: "Modern minimalist with warm walnut tones",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
    aspect: "3/4",
  },
  {
    name: "Velvet & Stone",
    tag: "Villa · Jubilee Hills",
    desc: "Dark luxury with natural stone accents",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80",
    aspect: "4/5",
  },
  {
    name: "The Cloud Kitchen",
    tag: "Commercial · HITEC City",
    desc: "Industrial-modern restaurant fitout",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80",
    aspect: "3/4",
  },
  {
    name: "Sunrise 404",
    tag: "2BHK · Manikonda",
    desc: "Compact smart design, Scandinavian feel",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    aspect: "4/5",
  },
  {
    name: "The Walnut Kitchen",
    tag: "Kitchen · Gachibowli",
    desc: "Dark walnut, quartz counters",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=80",
    aspect: "3/4",
  },
];

const services = [
  { name: "Full Home Interiors", desc: "Turnkey design from concept to keys-in-hand" },
  { name: "Modular Kitchen", desc: "Custom layouts engineered for Indian cooking" },
  { name: "Living & Dining", desc: "Statement spaces that anchor your home" },
  { name: "Commercial Interiors", desc: "Offices, restaurants, retail that work as hard as you do" },
];

const testimonials = [
  {
    text: "Arjun and his team transformed our 3BHK in Kondapur into something we didn't think was possible on our budget. The modular kitchen alone gets more compliments than anything else in the house.",
    name: "Priya & Karthik Sharma",
    location: "Kondapur",
  },
  {
    text: "We interviewed four designers before choosing Verso. The difference was clarity — they showed us exactly what we'd get, how long it would take, and what it would cost. No surprises.",
    name: "Ravi Teja Reddy",
    location: "Gachibowli",
  },
  {
    text: "Our restaurant in HITEC City needed to seat 80 but feel intimate. Verso nailed it. The industrial-warm concept was exactly right for the crowd here.",
    name: "Meera Iyer",
    location: "HITEC City",
  },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-end pb-16 lg:pb-24 overflow-hidden">
        {/* Background Image with parallax */}
        <div className="absolute inset-0">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80"
            alt="Luxury living room interior with warm lighting and textured walls"
            className="w-full h-full"
            speed={0.15}
            scale={1.2}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-secondary via-surface-secondary/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-secondary/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <HeroReveal>
              <p className="eyebrow mb-6">
                Interior Design Studio · Gachibowli, Hyderabad
              </p>
            </HeroReveal>

            <TextReveal as="h1" type="words" stagger={0.08} y={80} className="mb-6">
              Spaces That Speak Before You Do
            </TextReveal>

            <HeroReveal delay={0.6}>
              <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg mb-10 leading-relaxed">
                Architecture-led interiors for homes that demand more than
                decoration. We design environments — considered, layered, alive.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.8}>
              <div className="flex flex-wrap gap-4">
                <MagneticButton
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Book a Free Consultation
                </MagneticButton>
                <MagneticButton isLink href="/portfolio" className="btn-ghost">
                  View Our Work
                </MagneticButton>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICE MARQUEE ===== */}
      <MarqueeStrip
        items={[
          "Full Home Interiors",
          "Modular Kitchen",
          "Living & Dining",
          "Bedroom Design",
          "Bathroom Design",
          "Office Interiors",
          "Commercial Spaces",
          "Design Consultation",
        ]}
        separator="—"
        speed={35}
      />

      {/* ===== FEATURED PROJECTS — HORIZONTAL SCROLL ===== */}
      <section className="section-darker section-border-top">
        <div className="container pt-[var(--section-padding)]">
          <ScrollReveal>
            <p className="eyebrow mb-4">Selected Work</p>
          </ScrollReveal>
          <TextFlip as="h2" className="mb-4">
            Featured Projects
          </TextFlip>
        </div>

        {/* Horizontal scroll on desktop, vertical grid on mobile */}
        <div className="mt-10 pb-[var(--section-padding)]">
          {/* Desktop: horizontal scroll */}
          <HorizontalScroll className="hidden lg:block">
            {featuredProjects.map((project, i) => (
              <Link
                key={project.name}
                href="/portfolio"
                className="group flex-shrink-0 w-[420px] block"
              >
                <div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: project.aspect }}>
                  <img
                    src={project.image}
                    alt={`${project.name} — ${project.desc}`}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-secondary/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="font-accent text-[0.65rem] tracking-[0.12em] uppercase text-copper">
                      {project.tag}
                    </span>
                    <h3 className="font-display text-cream text-xl mt-1">
                      {project.name}
                    </h3>
                    <p className="text-text-secondary text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
            {/* End spacer */}
            <div className="flex-shrink-0 w-16" />
          </HorizontalScroll>

          {/* Mobile: vertical grid */}
          <div className="lg:hidden container">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {featuredProjects.slice(0, 4).map((project, i) => (
                <ScrollReveal key={project.name} delay={i * 100}>
                  <Link href="/portfolio" className="group block">
                    <MaskReveal delay={i * 150}>
                      <div className="relative overflow-hidden aspect-[3/4] rounded-sm">
                        <img
                          src={project.image}
                          alt={`${project.name} — ${project.desc}`}
                          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface-secondary/70 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <span className="font-accent text-[0.65rem] tracking-[0.12em] uppercase text-copper">
                            {project.tag}
                          </span>
                          <h3 className="font-display text-cream text-lg mt-1">
                            {project.name}
                          </h3>
                        </div>
                      </div>
                    </MaskReveal>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="container mt-10 text-center">
            <ScrollReveal>
              <MagneticButton isLink href="/portfolio" className="btn-ghost">
                View All Projects →
              </MagneticButton>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="section section-dark section-border-top">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <ScrollReveal>
                <p className="eyebrow mb-4">What We Do</p>
              </ScrollReveal>
              <TextReveal as="h2" type="words" className="mb-6">
                From Blueprint to Beautiful
              </TextReveal>
              <ScrollReveal delay={200}>
                <p className="text-text-secondary text-[var(--text-body-lg)] max-w-md">
                  Eight services, one studio. Every project gets the same
                  architecture-led thinking — whether it&apos;s a kitchen
                  renovation or a ground-up villa.
                </p>
                <MagneticButton isLink href="/services" className="btn-ghost mt-8 inline-flex">
                  Explore All Services →
                </MagneticButton>
              </ScrollReveal>
            </div>

            <div className="space-y-0">
              {services.map((service, i) => (
                <ScrollReveal key={service.name} delay={i * 100}>
                  <div className="group py-6 border-b border-border-copper flex justify-between items-start gap-4 cursor-default">
                    <div>
                      <h3 className="font-display text-cream text-lg group-hover:text-copper transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-text-secondary text-sm mt-1">
                        {service.desc}
                      </p>
                    </div>
                    <span className="text-copper opacity-0 translate-x-[-8px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 mt-1">
                      →
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="section section-accent section-border-top">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 text-center">
            {[
              { end: 12, suffix: "+", label: "Years of Practice" },
              { end: 280, suffix: "+", label: "Projects Delivered" },
              { end: 45, suffix: "+", label: "Ongoing Projects" },
              { end: 49, suffix: "", label: "Google Rating", isRating: true },
            ].map((stat) => (
              <ScrollReveal key={stat.label}>
                <div>
                  {stat.isRating ? (
                    <span className="stat-number stat-glow">4.9</span>
                  ) : (
                    <span className="stat-glow">
                      <Counter end={stat.end} suffix={stat.suffix} />
                    </span>
                  )}
                  <p className="stat-label mt-2">{stat.label}</p>
                  <div className="w-8 h-[1px] bg-copper mx-auto mt-3" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IMMERSIVE IMAGE BREAK ===== */}
      <section className="relative h-[50vh] lg:h-[70vh] overflow-hidden">
        <ParallaxImage
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80"
          alt="Interior design project — warm living room panorama"
          className="w-full h-full"
          speed={0.25}
          scale={1.3}
        />
        <div className="absolute inset-0 bg-surface-secondary/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <TextFlip as="p" className="font-display text-cream text-[clamp(1.5rem,4vw,3.5rem)] italic text-center px-6">
            Design is not what it looks like. Design is how it works.
          </TextFlip>
        </div>
      </section>

      {/* ===== PROCESS PREVIEW ===== */}
      <section className="section section-dark section-border-top">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">How We Work</p>
          </ScrollReveal>
          <TextReveal as="h2" type="words" className="mb-12">
            A Process You Can Trust
          </TextReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: "01",
                title: "Consult",
                desc: "We listen. Floor plans, lifestyle, budget — everything on the table.",
              },
              {
                step: "02",
                title: "Design",
                desc: "3D renders, material boards, costing. You see it before we build it.",
              },
              {
                step: "03",
                title: "Execute",
                desc: "Our team builds while you carry on with life. Weekly updates, zero surprises.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 150}>
                <div className="relative pl-6 border-l border-border-copper group hover:border-copper transition-colors duration-500">
                  <span className="font-accent text-copper text-sm font-medium">
                    {item.step}
                  </span>
                  <h3 className="font-display text-cream text-xl mt-2">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-10">
            <MagneticButton isLink href="/process" className="btn-ghost">
              See Full Process →
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section section-darker section-border-top">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">Client Stories</p>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 150}>
                <blockquote className="p-8 bg-surface-accent border border-border-subtle rounded-sm h-full flex flex-col group hover:border-border-copper transition-colors duration-500">
                  <p className="text-cream text-[var(--text-body)] leading-relaxed flex-1 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <footer className="mt-6 pt-4 border-t border-border-copper">
                    <cite className="not-italic">
                      <span className="text-copper text-sm font-medium block">
                        {t.name}
                      </span>
                      <span className="text-text-muted text-xs">{t.location}</span>
                    </cite>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="section section-dark section-border-top">
        <div className="container text-center">
          <TextFlip as="h2" className="mb-4">
            Let&apos;s Talk About Your Space
          </TextFlip>
          <ScrollReveal delay={200}>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg mx-auto mb-10">
              Every project starts with a conversation. No commitments, no
              pressure — just ideas.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <div className="flex flex-wrap justify-center gap-4">
              <MagneticButton
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book a Free Consultation
              </MagneticButton>
              <MagneticButton href="tel:+919876543210" className="btn-ghost">
                Call +91 98765 43210
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== STRUCTURED DATA ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "InteriorDesigner",
            name: "Verso Design Studio",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
            description:
              "Architecture-led interior design studio in Gachibowli, Hyderabad. 280+ residential and commercial projects delivered.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "2nd Floor, Skyview Towers",
              addressLocality: "Gachibowli",
              addressRegion: "Hyderabad",
              postalCode: "500032",
              addressCountry: "IN",
            },
            telephone: "+919876543210",
            email: "hello@versodesignstudio.in",
            url: "https://versodesignstudio.in",
            openingHours: "Mo-Sa 10:00-19:00",
            geo: {
              "@type": "GeoCoordinates",
              latitude: 17.4401,
              longitude: 78.3489,
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "87",
            },
            priceRange: "₹₹₹",
            areaServed: [
              "Gachibowli",
              "HITEC City",
              "Kondapur",
              "Madhapur",
              "Manikonda",
              "Jubilee Hills",
              "Banjara Hills",
            ],
          }),
        }}
      />
    </>
  );
}
