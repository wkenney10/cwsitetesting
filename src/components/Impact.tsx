import { IMPACT_STATS, IMPACT_NARRATIVE, FUTURE_GOALS, FUTURE_GOALS_NARRATIVE } from "@/lib/constants";
import { BookOpen, Users, Building, Lightbulb } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import StatCard from "./StatCard";

const goalIcons = [BookOpen, Users, Building, Lightbulb];

export default function Impact() {
  return (
    <SectionWrapper id="impact" background="white">
      {/* Stats */}
      <h2 className="text-4xl font-bold text-purple text-center mb-12">
        Educational Impact
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {IMPACT_STATS.map((stat, i) => (
          <StatCard key={i} value={stat.value} label={stat.label} />
        ))}
      </div>

      <div className="max-w-3xl mx-auto mb-20">
        <p className="text-gray-700 text-center leading-relaxed text-lg">
          {IMPACT_NARRATIVE}
        </p>
      </div>

      {/* Future Goals */}
      <h2 className="text-4xl font-bold text-purple text-center mb-4">
        Future Calls to Action
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        As New York City transitions to borough-based jails, College Way is
        poised for significant expansion.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {FUTURE_GOALS.map((goal, i) => {
          const Icon = goalIcons[i];
          return (
            <div
              key={i}
              className="flex gap-4 p-6 bg-purple-50 rounded-xl"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <Icon className="text-white" size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-purple mb-1">{goal.title}</h3>
                <p className="text-gray-600 text-sm">{goal.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-gray-700 text-center leading-relaxed max-w-3xl mx-auto">
        {FUTURE_GOALS_NARRATIVE}
      </p>
    </SectionWrapper>
  );
}
