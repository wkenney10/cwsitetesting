import { PROGRAMS } from "@/lib/constants";
import { GraduationCap, Scale, MapPin } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const iconMap = {
  GraduationCap,
  Scale,
  MapPin,
} as const;

export default function Programs() {
  return (
    <SectionWrapper id="programs" background="cream">
      <h2 className="text-4xl font-bold text-purple text-center mb-4">
        College Way In Action
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        Our programs provide education, mentorship, and support to incarcerated
        individuals and the communities around them.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {PROGRAMS.map((program, i) => {
          const Icon = iconMap[program.iconName];
          return (
            <div
              key={i}
              className="bg-white rounded-xl p-8 shadow-sm border-l-4 border-purple hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                <Icon className="text-purple" size={28} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-purple mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {program.description}
              </p>
              <span className="inline-block bg-gold/10 text-gold-dark px-3 py-1 rounded-full text-xs font-semibold">
                {program.stat}
              </span>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
