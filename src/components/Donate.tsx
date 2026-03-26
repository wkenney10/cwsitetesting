import { Heart } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function Donate() {
  return (
    <SectionWrapper id="donate" background="gold" className="text-center">
      <Heart
        className="mx-auto text-white/30 mb-6"
        size={48}
        aria-hidden="true"
      />
      <h2 className="text-4xl font-bold text-white mb-4">
        Support Our Mission
      </h2>
      <p className="text-white/90 max-w-2xl mx-auto mb-8 text-lg leading-relaxed">
        Your contribution helps bring higher education to those who need it
        most. Every donation supports course materials, mentorship programs,
        and the expansion of College Way to new facilities.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="mailto:connect@college-way.org?subject=Donation%20Inquiry"
          className="bg-white text-gold-dark hover:bg-cream px-8 py-3 rounded-full font-bold transition-colors"
        >
          Donate Now
        </a>
        <a
          href="#contact"
          className="border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-full font-bold transition-colors"
        >
          Get Involved
        </a>
      </div>
    </SectionWrapper>
  );
}
