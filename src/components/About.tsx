import { ABOUT_CONTENT } from "@/lib/constants";
import { Users, Award, BookOpen } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const icons = [Users, Award, BookOpen];

export default function About() {
  return (
    <SectionWrapper id="about" background="white">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left: Mission text */}
        <div>
          <h2 className="text-4xl font-bold text-purple mb-2">
            {ABOUT_CONTENT.heading}
          </h2>
          <p className="text-gold font-semibold text-lg mb-6">
            {ABOUT_CONTENT.subheading}
          </p>
          <div className="w-16 h-1 bg-gold mb-8" />

          <div className="space-y-4">
            {ABOUT_CONTENT.paragraphs.map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Right: Feature cards */}
        <div className="space-y-6">
          {ABOUT_CONTENT.features.map((feature, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="flex gap-4 p-6 bg-purple-50 rounded-xl"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-purple rounded-lg flex items-center justify-center">
                  <Icon className="text-white" size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-purple mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
