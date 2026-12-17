import type { Metadata } from "next";
import { DemoCentre } from "@/components/DemoCentre";

export const metadata: Metadata = {
  title: "Interactive Demonstrations",
  description: "Explore local, synthetic demonstrations of NEXVORA quality, data, AI, attendance, and business automation capabilities.",
  alternates: { canonical: "/demos" },
};

export default function DemosPage() {
  return <div className="bg-white"><section className="bg-navy-950 text-white pt-32 pb-20 border-b border-navy-700"><div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl"><span className="eyebrow text-cyan-400">Explore the approach</span><h1 className="text-4xl sm:text-5xl font-extrabold font-heading mt-4">Interactive Demonstration Centre</h1><p className="mt-5 text-lg text-gray-300 leading-relaxed">Explore transparent, local examples of the operational systems we can build. Every interaction uses synthetic demonstration data and has no external side effects.</p></div></section><section className="py-16 sm:py-24"><div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8"><DemoCentre /></div></section></div>;
}
