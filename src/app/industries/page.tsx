import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industryLandings } from "@/content/industries";

export const metadata: Metadata = { title: "Industries", description: "Explore practical software, AI, data, cloud, and automation approaches for common operational challenges by industry.", alternates: { canonical: "/industries" } };

export default function IndustriesPage() {
  return <div><section className="bg-navy-950 text-white pt-32 pb-20 border-b border-navy-700"><div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl"><span className="eyebrow text-cyan-400">Industry perspectives</span><h1 className="text-4xl sm:text-5xl font-extrabold mt-4">Technology built around real operational work.</h1><p className="mt-5 text-lg text-gray-300">Explore useful software, data, AI, and automation approaches for the challenges teams face every day. These pages describe relevant capabilities, not unverified client experience.</p></div></section><section className="py-16 sm:py-24 bg-gray-50"><div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{industryLandings.map((industry) => <Link key={industry.slug} href={`/industries/${industry.slug}`} className="group rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:border-blue-600 hover:shadow-md transition-all"><p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Industry</p><h2 className="mt-2 text-xl font-bold text-navy-950 group-hover:text-blue-600">{industry.name}</h2><p className="mt-3 text-sm leading-relaxed text-gray-600">{industry.introduction}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">Explore approach <ArrowRight className="w-4 h-4" /></span></Link>)}</div></section></div>;
}
