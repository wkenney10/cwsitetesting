import { CONTACT_INFO } from "@/lib/constants";
import { Mail, Globe, HandHeart, Users } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function Contact() {
  return (
    <SectionWrapper id="contact" background="white">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left: Join Us */}
        <div>
          <h2 className="text-4xl font-bold text-purple mb-4">Join Us</h2>
          <div className="w-16 h-1 bg-gold mb-6" />
          <p className="text-gray-700 leading-relaxed mb-6">
            {CONTACT_INFO.joinText}
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            {CONTACT_INFO.ctaText}
          </p>

          <div className="space-y-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-3 text-purple hover:text-gold transition-colors group"
            >
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                <Mail size={20} aria-hidden="true" />
              </div>
              <span className="font-medium">{CONTACT_INFO.email}</span>
            </a>
            <div className="flex items-center gap-3 text-purple">
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Globe size={20} aria-hidden="true" />
              </div>
              <span className="font-medium">{CONTACT_INFO.website}</span>
            </div>
          </div>
        </div>

        {/* Right: How to get involved */}
        <div>
          <h3 className="text-2xl font-bold text-purple mb-6">
            Ways to Get Involved
          </h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
                <Users className="text-gold-dark" size={24} aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1">Volunteer</h4>
                <p className="text-gray-600 text-sm">
                  Join as a Justice Fellow and co-teach courses at Rikers
                  Island. Make a direct impact through mentorship.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
                <HandHeart
                  className="text-gold-dark"
                  size={24}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1">
                  Partner With Us
                </h4>
                <p className="text-gray-600 text-sm">
                  We are always seeking new partners and new voices to join the
                  movement for education equity.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
                <Mail
                  className="text-gold-dark"
                  size={24}
                  aria-hidden="true"
                />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-1">Stay Connected</h4>
                <p className="text-gray-600 text-sm">
                  Reach out to learn more about our programs, upcoming events,
                  and how you can support our mission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
