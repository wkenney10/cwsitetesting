import { DIRECTOR_MESSAGE } from "@/lib/constants";
import { Quote } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function DirectorMessage() {
  return (
    <SectionWrapper id="director" background="white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-purple mb-4">
            A Message From the Director
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </div>

        <div className="relative bg-purple-50 rounded-2xl p-8 md:p-12">
          <Quote
            className="absolute top-6 left-6 text-purple/10"
            size={64}
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-4">
            {DIRECTOR_MESSAGE.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-gray-700 leading-relaxed ${
                  i === 0 ? "font-semibold text-purple" : ""
                }`}
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="w-14 h-14 bg-purple rounded-full flex items-center justify-center text-white font-bold text-lg">
              KM
            </div>
            <div>
              <p className="font-bold text-purple">
                {DIRECTOR_MESSAGE.closing}
              </p>
              <p className="font-bold text-purple">
                {DIRECTOR_MESSAGE.name}
              </p>
              <p className="text-gray-500 text-sm">
                {DIRECTOR_MESSAGE.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
