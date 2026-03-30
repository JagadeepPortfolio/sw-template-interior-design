import ScrollReveal from "@/components/ScrollReveal";
import MaskReveal from "@/components/MaskReveal";
import TextReveal from "@/components/TextReveal";
import TextFlip from "@/components/TextFlip";
import ParallaxImage from "@/components/ParallaxImage";

const philosophy = [
  {
    title: "Material First",
    desc: "We start with stone, wood, metal, and fabric before we think about color. Materials have character. Paint doesn't.",
  },
  {
    title: "Light Is a Material",
    desc: "Natural and artificial light are designed, not defaulted. Every room has a light plan.",
  },
  {
    title: "Less, But Better",
    desc: "We'd rather have three perfect elements than twelve average ones. Editing is design.",
  },
  {
    title: "Indian Homes, Indian Lives",
    desc: "Pooja rooms, joint family storage, kitchen ventilation, servant quarters — we design for how Indian families actually live.",
  },
  {
    title: "Budget Is a Creative Constraint",
    desc: "Limitations force better decisions. We've done award-worthy work at ₹800/sqft.",
  },
];

const team = [
  { name: "Arjun Menon", role: "Founder & Principal Designer" },
  { name: "Kavitha Rao", role: "Senior Interior Architect" },
  { name: "Imran Sheikh", role: "Project Manager & Site Head" },
];

export const metadata = {
  title: "About Us | Verso Design Studio — Interior Design Gachibowli",
  description:
    "Meet the team behind Verso Design Studio. 12+ years of architecture-led interior design in Hyderabad. IIID member, featured in AD India.",
};

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div>
                <ScrollReveal>
                  <p className="eyebrow mb-4">Our Story</p>
                </ScrollReveal>
                <TextReveal as="h1" type="words" stagger={0.07} className="mb-6">
                  Design Is How a Space Makes You Feel
                </TextReveal>
                <ScrollReveal delay={300}>
                  <p className="text-text-secondary text-[var(--text-body-lg)] leading-relaxed">
                    We don&apos;t decorate rooms. We design how a space makes you feel
                    when you walk in, how it works when you live in it, and how it
                    ages as your life changes.
                  </p>
                </ScrollReveal>
              </div>
            </div>
            <MaskReveal delay={300}>
              <ParallaxImage
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Architect working at studio with warm lighting"
                className="aspect-[4/5] rounded-sm"
                speed={0.15}
              />
            </MaskReveal>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="section section-darker section-border-top">
        <div className="container max-w-3xl">
          <TextFlip as="h2" className="mb-8">
            Meet Arjun Menon
          </TextFlip>
          <ScrollReveal delay={100}>
            <div className="space-y-5 text-text-secondary text-[var(--text-body-lg)] leading-relaxed">
              <p>
                Arjun Menon started Verso Design Studio in 2014 with one belief:
                interiors should be designed around how people actually live — not
                around trends that expire in two years.
              </p>
              <p>
                After graduating from the School of Planning and Architecture,
                Delhi, and spending four years at a leading Bangalore practice,
                Arjun returned to Hyderabad to build a studio that treats every
                home as an architectural project — not a decorating job.
              </p>
              <p>
                Twelve years and 280+ projects later, Verso has become
                Gachibowli&apos;s most trusted name for architecture-led interior
                design. From compact 2BHKs to sprawling villas, the studio&apos;s
                work is recognized for restraint, material honesty, and spaces that
                feel considered — never decorated.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="section section-dark section-border-top">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">What We Believe</p>
          </ScrollReveal>
          <TextReveal as="h2" type="words" className="mb-12">
            Design Philosophy
          </TextReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {philosophy.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div className="p-8 bg-surface-accent border border-border-subtle rounded-sm h-full">
                  <div className="w-8 h-[1px] bg-copper mb-6" />
                  <h3 className="font-display text-cream text-lg mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-darker section-border-top">
        <div className="container">
          <ScrollReveal>
            <p className="eyebrow mb-4">The Team</p>
            <h2 className="mb-12">People Behind <em>Verso</em></h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 150}>
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full bg-surface-accent border border-border-copper flex items-center justify-center mb-5">
                    <span className="font-display text-copper text-2xl">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <h3 className="font-display text-cream text-lg">{member.name}</h3>
                  <p className="text-text-secondary text-sm mt-1">{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-8 text-center">
            <p className="text-text-muted text-sm">
              + team of 8 designers, 4 project managers, 15+ trusted contractors
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Credentials */}
      <section className="section section-dark section-border-top">
        <div className="container">
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: "280+", label: "Projects Completed" },
                { value: "IIID", label: "Certified Member" },
                { value: "AD India", label: "Featured Studio" },
                { value: "Houzz 2024", label: "Top Designer India" },
              ].map((cred, i) => (
                <div key={cred.label}>
                  <span className="font-accent text-copper text-xl lg:text-2xl font-medium">
                    {cred.value}
                  </span>
                  <p className="text-text-secondary text-sm mt-2">{cred.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
