import { ALUMNI_PROFILES } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Quote } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alumni | College Way",
  description:
    "Where Are They Now? Celebrating College Way alumni and their journeys after the program.",
};

export default function AlumniPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="pt-24">
        {/* Hero banner */}
        <section className="bg-gradient-to-br from-purple-dark via-purple to-purple-light py-20 px-6">
          <div className="container-max text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
              Where Are They Now?
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Celebrating Our College Way Alumni
            </p>
          </div>
        </section>

        {/* Back link */}
        <div className="container-max px-6 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-purple hover:text-gold transition-colors text-sm font-medium"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        {/* Alumni profiles */}
        <section className="section-padding">
          <div className="container-max space-y-16">
            {ALUMNI_PROFILES.map((profile, i) => (
              <article
                key={i}
                className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
              >
                <div className="grid md:grid-cols-3 gap-0">
                  {/* Left: Profile info */}
                  <div className="bg-purple-50 p-8 md:p-10 flex flex-col justify-center items-center text-center">
                    <div className="w-24 h-24 bg-purple rounded-full flex items-center justify-center text-white font-bold text-3xl mb-4">
                      {profile.initials}
                    </div>
                    <h2 className="text-2xl font-bold text-purple mb-1">
                      {profile.name}
                    </h2>
                    <p className="text-gold font-semibold text-sm mb-3">
                      {profile.joined}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {profile.currentRole}
                    </p>
                  </div>

                  {/* Right: Story */}
                  <div className="md:col-span-2 p-8 md:p-10 relative">
                    <Quote
                      className="absolute top-6 right-6 text-purple/5"
                      size={80}
                      aria-hidden="true"
                    />
                    <div className="relative z-10 space-y-4">
                      {profile.paragraphs.map((p, j) => (
                        <p
                          key={j}
                          className="text-gray-700 leading-relaxed"
                        >
                          {j === profile.paragraphs.length - 1 ? (
                            <em>&ldquo;{p}&rdquo;</em>
                          ) : (
                            p
                          )}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gold py-16 px-6 text-center">
          <div className="container-max">
            <h2 className="text-3xl font-bold text-white mb-4 font-serif">
              Be Part of the Next Success Story
            </h2>
            <p className="text-white/90 max-w-lg mx-auto mb-8">
              Whether as a volunteer, donor, or partner, you can help transform
              lives through education.
            </p>
            <Link
              href="/#contact"
              className="bg-white text-gold-dark hover:bg-cream px-8 py-3 rounded-full font-bold transition-colors inline-block"
            >
              Get Involved
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
