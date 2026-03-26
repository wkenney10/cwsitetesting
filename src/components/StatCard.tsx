interface StatCardProps {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="text-center p-6">
      <div className="text-5xl font-serif font-bold text-purple mb-2">
        {value}
      </div>
      <div className="text-gray-600 text-sm uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}
