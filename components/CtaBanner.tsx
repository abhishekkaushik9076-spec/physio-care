import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export default function CtaBanner({
  title = "Ready to Start Your Pain-Free Recovery?",
  subtitle = "Book a 1-on-1 consultation with our certified physiotherapists today and get a personalized treatment plan.",
}: CtaBannerProps) {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-teal-700 to-teal-600 rounded-3xl p-8 sm:p-12 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
          <p className="mt-3 text-teal-100 text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-white text-teal-800 font-semibold px-6 py-3.5 rounded-xl hover:bg-teal-50 transition shrink-0 shadow-sm"
        >
          <Calendar className="h-5 w-5 text-teal-600" />
          <span>Book Appointment</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
