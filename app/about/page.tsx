import { Target, Eye, CheckCircle2, Sparkles } from "lucide-react";
import {
  clinicInfo,
  services,
  treatmentApproaches,
  experts,
  facilities,
  whyChooseUs,
} from "../../data/clinicData";
import PageHeader from "../../components/PageHeader";
import SectionHeading from "../../components/SectionHeading";
import ServiceCard from "../../components/ServiceCard";
import ExpertCard from "../../components/ExpertCard";
import CtaBanner from "../../components/CtaBanner";
import ScrollReveal from "../../components/ScrollReveal";

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        badge="About Our Center"
        title="Healing With Care & Clinical Precision"
        subtitle="Learn about our mission, evidence-based rehabilitation methods, and the certified specialists dedicated to your recovery."
      />

      {/* Detailed Introduction */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden shadow-lg border-4 border-white">
              <img
                src="/imgs/clinic.jpg"
                alt="PhysioCare Rehabilitation Center"
                className="w-full h-[380px] object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">
              Who We Are
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              12+ Years of Restoring Strength, Mobility & Confidence
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              At <strong>{clinicInfo.name}</strong>, we believe physical therapy
              goes far beyond temporary pain relief. Founded with a vision to
              deliver personalized, evidence-based rehabilitation, our clinic
              helps patients recover from chronic pain, sports injuries,
              neurological conditions, and post-surgical stiffness.
            </p>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Every patient begins with a thorough biomechanical evaluation so
              our physiotherapists can design a targeted, step-by-step recovery
              plan tailored to your lifestyle and goals.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {clinicInfo.stats.slice(0, 2).map((stat, i) => (
                <div
                  key={i}
                  className="bg-teal-50/70 border border-teal-100 p-4 rounded-xl"
                >
                  <p className="text-2xl font-extrabold text-teal-700">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 bg-slate-100/70 border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Our Mission
              </h3>
              <p className="text-slate-600 leading-relaxed">
                To empower every patient to live a pain-free, active life by
                providing compassionate, 1-on-1 physiotherapy care backed by
                modern clinical science and ethical medical practices.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Our Vision
              </h3>
              <p className="text-slate-600 leading-relaxed">
                To be the most trusted center for physical rehabilitation and
                preventive movement care, setting benchmarks in patient recovery
                outcomes and clinical excellence.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            badge="Treatments & Specializations"
            title="Comprehensive Rehabilitation Programs"
            subtitle="Explore our specialized therapies and the clinical methods we use for lasting recovery."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 100}>
              <ServiceCard
                title={service.title}
                shortDesc={service.shortDesc}
                fullDesc={service.fullDesc}
                methods={service.methods}
                detailed={true}
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Rehabilitation Process */}
      <section className="py-16 bg-slate-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block bg-teal-500/20 text-teal-300 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                Patient Care Approach
              </span>
              <h2 className="text-3xl font-bold sm:text-4xl">
                How Our Rehabilitation Process Works
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatmentApproaches.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 h-full">
                  <span className="text-teal-400 font-bold text-sm">
                    Step 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-2">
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

      {/* Physiotherapist Profiles */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            badge="Our Specialists"
            title="Qualified & Experienced Physiotherapists"
            subtitle="Meet the licensed clinical experts who guide your recovery journey."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experts.map((expert, idx) => (
            <ScrollReveal key={expert.id} delay={idx * 120}>
              <ExpertCard {...expert} showBio={true} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Why Choose Us & Facilities */}
      <section className="py-16 bg-teal-50/50 border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full">
              <h3 className="text-2xl font-bold text-slate-900 mb-5">
                Why Patients Choose {clinicInfo.name}
              </h3>
              <ul className="space-y-4">
                {whyChooseUs.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-slate-700"
                  >
                    <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-full">
              <h3 className="text-2xl font-bold text-slate-900 mb-5">
                Clinical Facilities & Infrastructure
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {facilities.map((fac, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                      <Sparkles className="h-4 w-4 text-teal-600 shrink-0" />
                      <h4 className="text-sm">{fac.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {fac.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ScrollReveal>
        <CtaBanner
          title="Have Questions About Your Treatment?"
          subtitle="Connect with our physiotherapy team to discuss your symptoms and schedule an assessment."
        />
      </ScrollReveal>
    </div>
  );
}
