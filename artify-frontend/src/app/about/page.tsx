import Link from "next/link";
import { Heart, Globe, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-sand/30 py-20 px-4 md:px-8 border-b border-sand">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-earth">
            Our Story
          </h1>
          <p className="text-xl text-clay max-w-3xl mx-auto leading-relaxed">
            Artify was born out of a simple belief: that the most beautiful creations in the world aren't made in factories, but by the careful, calloused hands of street artisans who pour their heritage into every piece.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="w-full max-w-5xl mx-auto py-16 px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-earth">Bridging the Gap</h2>
            <p className="text-lg text-clay leading-relaxed">
              For generations, immensely talented pottery makers, clay artists, and handweavers have relied entirely on local foot traffic to sustain their livelihoods. Their crafts carry the weight of centuries-old traditions, yet their reach has historically been limited to a single street corner.
            </p>
            <p className="text-lg text-clay leading-relaxed">
              We built Artify to bridge that gap. We provide a digital storefront for artisans who might not have the means or technical expertise to build an e-commerce website themselves.
            </p>
          </div>
          <div className="bg-sand/20 rounded-lg p-8 border border-sand">
            <img 
              src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop" 
              alt="Artisan hands shaping clay" 
              className="w-full h-auto rounded-md shadow-md mb-6"
            />
            <blockquote className="text-earth font-serif italic text-lg border-l-4 border-terracotta pl-4">
              "When you buy a handmade object, you are buying a piece of someone's heart, a moment of their life, and a fragment of their soul."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="w-full bg-earth text-sand py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-beige mb-4">Our Core Values</h2>
            <p className="text-lg max-w-2xl mx-auto">
              We operate on a model that prioritizes the creator over the corporation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 bg-sand/10 rounded-full flex items-center justify-center text-beige mb-2">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold text-beige">Fair Compensation</h3>
              <p className="text-sm leading-relaxed text-sand/80">
                Unlike massive retailers, Artify takes an incredibly minimal fee to keep the servers running. The vast majority of every purchase goes directly into the artisan's pocket.
              </p>
            </div>

            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 bg-sand/10 rounded-full flex items-center justify-center text-beige mb-2">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-bold text-beige">Cultural Preservation</h3>
              <p className="text-sm leading-relaxed text-sand/80">
                By making handmade crafts financially viable in the modern world, we help ensure that ancient techniques are passed down to the next generation rather than forgotten.
              </p>
            </div>

            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 bg-sand/10 rounded-full flex items-center justify-center text-beige mb-2">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold text-beige">Authenticity Guaranteed</h3>
              <p className="text-sm leading-relaxed text-sand/80">
                We personally vet our sellers. You won't find drop-shipped factory goods here—only 100% genuine, handmade creations from real people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 px-4 text-center">
        <h2 className="text-3xl font-bold text-earth mb-6">Ready to support an artisan?</h2>
        <div className="flex justify-center gap-4">
          <Link 
            href="/products" 
            className="bg-terracotta text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-opacity-90 transition-all shadow-md"
          >
            Shop the Collection
          </Link>
          <Link 
            href="/register" 
            className="bg-white border-2 border-clay text-clay px-8 py-3 rounded-md text-lg font-semibold hover:bg-clay hover:text-white transition-all"
          >
            Become a Seller
          </Link>
        </div>
      </section>
    </div>
  );
}
