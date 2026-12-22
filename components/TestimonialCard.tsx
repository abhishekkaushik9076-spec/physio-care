import { Star } from "lucide-react";

interface TestimonialProps {
  name: string;
  condition: string;
  rating: number;
  review: string;
}

export default function TestimonialCard({
  name,
  condition,
  rating,
  review,
}: TestimonialProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex gap-1 text-amber-400 mb-3">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <p className="text-slate-600 text-sm italic leading-relaxed">
          &ldquo;{review}&rdquo;
        </p>
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 text-sm">{name}</h4>
          <p className="text-xs text-slate-500">{condition}</p>
        </div>
      </div>
    </div>
  );
}
