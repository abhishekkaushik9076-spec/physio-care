import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  Share2,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { clinicInfo } from "../../data/clinicData";
import PageHeader from "../../components/PageHeader";
import ContactForm from "../../components/ContactForm";
import ScrollReveal from "../../components/ScrollReveal";

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        badge="Contact Us"
        title="Get In Touch & Book Your Visit"
        subtitle="Have questions about a treatment or ready to schedule your physiotherapy session? Reach out to our team."
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Clinic Information
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Visit our center or call us directly for same-day
                    appointment availability.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Center Address
                      </h4>
                      <p className="text-slate-600 mt-0.5">
                        {clinicInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Phone / WhatsApp
                      </h4>
                      <p className="text-slate-600 mt-0.5">
                        {clinicInfo.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Email Address
                      </h4>
                      <p className="text-slate-600 mt-0.5">
                        {clinicInfo.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        Working Hours
                      </h4>
                      <div className="text-slate-600 mt-0.5 space-y-0.5">
                        {clinicInfo.hours.map((h, i) => (
                          <p key={i}>
                            <span className="font-medium text-slate-700">
                              {h.days}:
                            </span>{" "}
                            {h.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Connect With Us
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      {
                        icon: Share2,
                        label: "Instagram",
                        href: "https://instagram.com",
                      },
                      {
                        icon: MessageCircle,
                        label: "Facebook",
                        href: "https://facebook.com",
                      },
                      {
                        icon: ExternalLink,
                        label: "LinkedIn",
                        href: "https://linkedin.com",
                      },
                      { icon: Globe, label: "Website", href: "/" },
                    ].map((social, idx) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={idx}
                          href={social.href}
                          target={
                            social.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium hover:bg-teal-600 hover:text-white transition"
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{social.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delay={150}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
