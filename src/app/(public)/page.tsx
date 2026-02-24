import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HomeContent } from "./home-content";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <HomeContent />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/40 via-black to-black" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920')] bg-cover bg-center opacity-30" />
      <div className="container relative px-4 py-24 md:py-36">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-2 text-amber-400 font-medium tracking-widest uppercase text-sm">
            <Sparkles className="h-4 w-4" />
            Timeless Elegance Since 1990
          </p>
          <h1 className="font-[family-name:var(--font-cinzel)] text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Crafted for
            <br />
            <span className="text-amber-400">Forever</span>
          </h1>
          <p className="text-lg text-amber-100/80 mb-8 max-w-md">
            Discover our exquisite collection of fine jewellery. Gold, silver, diamonds & platinum—each piece tells a story of craftsmanship and luxury.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-500 text-black font-semibold">
              <Link href="/products">
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10">
              <Link href="/rates">Live Metal Rates</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
