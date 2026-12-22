import { Activity, CheckCircle2 } from "lucide-react";

interface ServiceProps {
  title: string;
  shortDesc: string;
  fullDesc?: string;
  methods?: string[];
  detailed?: boolean;
}

export default function ServiceCard({
  title,
  shortDesc,
  fullDesc,
  methods = [],
  detailed = false,
}: ServiceProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-300 transition flex flex-col justify-between">
      <div>
        <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
          <Activity className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          {detailed && fullDesc ? fullDesc : shortDesc}
        </p>
      </div>

      {detailed && methods.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">
            Key Methods
          </p>
          <ul className="space-y-1.5">
            {methods.map((method, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                <span>{method}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
