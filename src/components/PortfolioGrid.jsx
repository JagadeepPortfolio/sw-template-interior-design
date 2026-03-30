"use client";
import { useState } from "react";
import BlurReveal from "./BlurReveal";

const projects = [
  { id: 1, name: "The Horizon Residence", location: "3BHK, Kondapur", category: "Full Home", desc: "Modern minimalist, warm walnut tones", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80" },
  { id: 2, name: "Velvet & Stone", location: "Villa, Jubilee Hills", category: "Full Home", desc: "Dark luxury, natural stone, brass accents", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80" },
  { id: 3, name: "The Cloud Kitchen", location: "HITEC City", category: "Commercial", desc: "Industrial-modern restaurant", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80" },
  { id: 4, name: "Sunrise 404", location: "2BHK, Manikonda", category: "Full Home", desc: "Compact smart design, light Scandinavian feel", image: "https://images.unsplash.com/photo-1598928506311-c55ez637a572?w=800&q=80" },
  { id: 5, name: "The Walnut Kitchen", location: "Gachibowli", category: "Kitchen", desc: "Dark walnut, quartz counters", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80" },
  { id: 6, name: "Studio 12", location: "Kondapur", category: "Commercial", desc: "Minimal home office, floating desk", image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=800&q=80" },
  { id: 7, name: "The Jade Bathroom", location: "Jubilee Hills", category: "Bathroom", desc: "Green marble, rain shower, freestanding tub", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80" },
  { id: 8, name: "Ivory & Linen", location: "Banjara Hills", category: "Bedroom", desc: "Neutral palette, linen textures, cove lighting", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80" },
  { id: 9, name: "Terracotta Terrace", location: "Madhapur", category: "Living Room", desc: "Terracotta accents, arched niches, warm lighting", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80" },
];

const categories = ["All", "Full Home", "Kitchen", "Living Room", "Bedroom", "Bathroom", "Commercial"];

export default function PortfolioGrid() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`font-accent text-xs tracking-[0.08em] uppercase px-4 py-2 border transition-all duration-300 ${
              active === cat
                ? "bg-copper text-surface-secondary border-copper"
                : "bg-transparent text-text-secondary border-border-copper hover:border-copper hover:text-copper"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
        {filtered.map((project, i) => (
          <BlurReveal key={project.id} delay={i * 100}>
            <div className="group break-inside-avoid overflow-hidden rounded-sm bg-surface-accent">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.desc}`}
                  className="w-full object-cover transition-transform duration-700 ease-[var(--ease-luxury)] group-hover:scale-105"
                  style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1" }}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-accent text-[0.65rem] tracking-[0.12em] uppercase text-copper">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-cream text-lg">{project.name}</h3>
                <p className="text-text-secondary text-sm mt-1">{project.location}</p>
                <p className="text-text-muted text-sm mt-2">{project.desc}</p>
              </div>
            </div>
          </BlurReveal>
        ))}
      </div>
    </div>
  );
}
