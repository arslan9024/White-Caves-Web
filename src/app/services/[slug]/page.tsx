import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WHITE_CAVES_SERVICES_CATALOG } from '../../../../../shared/contracts/servicesCatalog.constants';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return WHITE_CAVES_SERVICES_CATALOG.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = WHITE_CAVES_SERVICES_CATALOG.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found | White Caves' };
  return {
    title: `${service.title} | White Caves Real Estate LLC`,
    description: service.subtitle,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = WHITE_CAVES_SERVICES_CATALOG.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="relative min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white">
      <Navbar />
      <main className="flex-1 px-6 lg:px-12 py-20 max-w-4xl mx-auto w-full">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-[#E31E24] mb-8"
        >
          <ArrowLeft size={14} /> Back to All Services
        </Link>

        <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#E31E24] font-bold">
          <ShieldCheck size={14} /> {service.category}
        </span>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3">
          {service.title}
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 mt-4 leading-relaxed">
          {service.subtitle}
        </p>

        <div className="flex flex-wrap gap-2 mt-6 text-xs font-bold uppercase tracking-wider">
          {service.purpose && (
            <span className="px-3 py-1 rounded-full bg-[#E31E24]/10 text-[#E31E24]">
              Purpose: {service.purpose}
            </span>
          )}
          {service.usageCategory && (
            <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">
              Usage: {service.usageCategory}
            </span>
          )}
          {service.constructionStatus && (
            <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">
              Construction: {service.constructionStatus}
            </span>
          )}
          {service.saleMarketType && (
            <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800">
              Market: {service.saleMarketType}
            </span>
          )}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E31E24] text-white text-sm font-bold hover:bg-[#c8191e] transition-colors"
          >
            Request Consultation <ArrowUpRight size={16} />
          </Link>
          <Link
            href="/property-ontology"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm font-bold hover:border-[#E31E24] transition-colors"
          >
            View 4-Axis Ontology
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
