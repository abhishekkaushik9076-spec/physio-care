import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import {
  clinicInfo,
  services,
  treatmentApproaches,
  experts,
  testimonials,
  facilities,
} from "../data/clinicData";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ExpertCard from "../components/ExpertCard";
import TestimonialCard from "../components/TestimonialCard";
import CtaBanner from "../components/CtaBanner";
import ScrollReveal from "../components/ScrollReveal";

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-teal-50/70 to-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <ShieldCheck className="h-4 w-4" />
              Trusted Physiotherapy & Rehab Center
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              {clinicInfo.tagline}
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              {clinicInfo.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-teal-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-teal-700 transition shadow-sm"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-white text-slate-800 border border-slate-300 px-6 py-3.5 rounded-xl font-semibold hover:border-teal-600 hover:text-teal-700 transition"
              >
                Explore Our Clinic
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="/imgs/hero.jpg"
                alt="Physiotherapy rehabilitation session"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="py-12 bg-white border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {clinicInfo.stats.map((stat, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <p className="text-3xl sm:text-4xl font-extrabold text-teal-600">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. Services Overview */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            badge="Our Services"
            title="Specialized Physiotherapy Treatments"
            subtitle="Comprehensive, non-surgical rehabilitation programs tailored to your body's recovery needs."
          />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 100}>
              <ServiceCard
                title={service.title}
                shortDesc={service.shortDesc}
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. Treatment Approaches */}
      <section className="py-16 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                How We Heal
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Our 4-Step Rehabilitation Approach
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatmentApproaches.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 h-full">
                  <span className="w-9 h-9 rounded-lg bg-teal-600 text-white font-bold flex items-center justify-center mb-4">
                    0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Experts */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            badge="Clinical Team"
            title="Meet Our Expert Physiotherapists"
            subtitle="Experienced, certified specialists committed to guiding you through every stage of rehabilitation."
          />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experts.map((expert, idx) => (
            <ScrollReveal key={expert.id} delay={idx * 120}>
              <ExpertCard {...expert} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 6. Facilities Highlights */}
      <section className="py-16 bg-teal-50/50 border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <SectionHeading
              badge="Infrastructure"
              title="Modern Facilities Built for Faster Recovery"
              subtitle="Our center features dedicated rehab zones and advanced clinical modalities."
              centered={false}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {facilities.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border border-slate-200"
                >
                  <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                    <Sparkles className="h-4 w-4 text-teal-600 shrink-0" />
                    <h4 className="text-sm">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="rounded-3xl overflow-hidden shadow-lg border-4 border-white">
              <img
                src="/imgs/clinic.jpg"
                alt="Modern physiotherapy clinic interior"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Patient Testimonials */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            badge="Patient Stories"
            title="What Our Patients Say"
            subtitle="Real recovery experiences from patients who trusted us with their mobility."
          />
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 120}>
              <TestimonialCard {...item} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 8. CTA Banner */}
      <ScrollReveal>
        <CtaBanner />
      </ScrollReveal>
    </div>
  );
}
