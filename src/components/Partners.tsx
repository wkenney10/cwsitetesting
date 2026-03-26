import { PARTNERS } from "@/lib/constants";
import {
  GraduationCap,
  Scale,
  Shield,
  Library,
  Heart,
  Gavel,
  Building2,
  Users,
  Star,
} from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const partnerIcons = [
  GraduationCap,
  Scale,
  Shield,
  Library,
  Heart,
  Gavel,
  Building2,
  Users,
  Star,
];

export default function Partners() {
  return (
    <SectionWrapper id="partners" background="cream">
      <h2 className="text-4xl font-bold text-purple text-center mb-4">
        Our Partners
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        We work alongside leading institutions and organizations committed to
        education and justice.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PARTNERS.map((partner, i) => {
          const Icon = partnerIcons[i];
          return (
            <div
              key={i}
              className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <Icon className="text-purple" size={20} aria-hidden="true" />
              </div>
              <span className="font-medium text-gray-800 text-sm">
                {partner}
              </span>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
