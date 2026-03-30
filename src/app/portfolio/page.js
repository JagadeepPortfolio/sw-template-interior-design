import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import PortfolioGrid from "@/components/PortfolioGrid";

export const metadata = {
  title: "Portfolio | Verso Design Studio — Interior Design Projects Hyderabad",
  description:
    "Browse 280+ completed interior design projects in Hyderabad. Kitchens, living rooms, bedrooms, bathrooms, full homes & commercial spaces.",
};

export default function Portfolio() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">Our Work</p>
            <h1 className="mb-6 max-w-xl">
              Projects, Not <em>Promises</em>
            </h1>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-lg">
              Every image is a real project. Real homes. Real budgets. Real
              Hyderabad.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-16 lg:pb-24">
        <div className="container">
          <PortfolioGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="section section-accent section-border-top">
        <div className="container text-center">
          <ScrollReveal>
            <h2 className="mb-4">
              Your Project Could Be <em>Next</em>
            </h2>
            <p className="text-text-secondary text-[var(--text-body-lg)] max-w-md mx-auto mb-8">
              Let&apos;s discuss what your space could become.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/919876543210?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20I%E2%80%99m%20interested%20in%20a%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Book a Free Consultation
              </a>
              <Link href="/before-after" className="btn-ghost">
                See Before & After →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
