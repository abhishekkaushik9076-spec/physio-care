import Link from "next/link";
import { Activity, MapPin, Phone, Mail, Clock } from "lucide-react";
import { clinicInfo } from "../data/clinicData";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-xl mb-3">
            <Activity className="h-6 w-6 text-teal-400" />
            <span>{clinicInfo.name}</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {clinicInfo.description}
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-teal-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-teal-400 transition">
                About Us & Treatments
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-teal-400 transition">
                Book an Appointment
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Contact & Timings</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-1" />
              <span>{clinicInfo.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-teal-400 shrink-0" />
              <span>{clinicInfo.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-teal-400 shrink-0" />
              <span>{clinicInfo.email}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="h-4 w-4 text-teal-400 shrink-0 mt-1" />
              <div>
                {clinicInfo.hours.map((h, i) => (
                  <p key={i}>
                    {h.days}: {h.time}
                  </p>
                ))}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © 2026 {clinicInfo.name}. All rights reserved.
      </div>
    </footer>
  );
}
