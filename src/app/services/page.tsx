import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Code,
  Cloud,
  Cpu,
  TrendingUp,
  FlaskConical,
  Boxes,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { tone, BrandStripes } from '@/components/Brand';

export const metadata: Metadata = {
  title: { absolute: 'Technology Services | AI, Software & Cloud | TechVerge' },
  description:
    "Explore TechVerge's capabilities in software engineering, cloud infrastructure, artificial intelligence, IT consultancy, research and software solutions.",
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Technology Services | AI, Software & Cloud | TechVerge',
    description:
      "Explore TechVerge's capabilities in software engineering, cloud infrastructure, artificial intelligence, IT consultancy, research and software solutions.",
    url: 'https://techverge.africa/services',
  },
  twitter: {
    title: 'Technology Services | AI, Software & Cloud | TechVerge',
    description:
      "Explore TechVerge's capabilities in software engineering, cloud infrastructure, artificial intelligence, IT consultancy, research and software solutions.",
  },
};

const coreServices = [
  {
    number: '01',
    id: 'software-development',
    title: 'Software Development & Engineering',
    category: 'Application Engineering',
    icon: Code,
    image: '/images/services/software-development.webp',
    imagePosition: '78% center',
    copy: 'We design and develop reliable, scalable software applications and digital platforms tailored to specific business needs. From web applications to complex enterprise systems, we turn ideas into functional technology.',
    offerHeading: 'What We Offer',
    offerings: [
      'Custom Software Development',
      'Web Application Development',
      'Frontend & Backend Engineering',
      'API Development & Integration',
      'Enterprise Software Systems',
      'System Modernisation',
    ],
  },
  {
    number: '02',
    id: 'cloud-infrastructure',
    title: 'Cloud Computing & Infrastructure',
    category: 'Cloud & DevOps',
    icon: Cloud,
    image: '/images/services/cloud-infrastructure.webp',
    imagePosition: 'center 40%',
    copy: 'We design, deploy and manage secure, scalable cloud environments that support modern applications, business operations and digital infrastructure. Our approach focuses on reliability, performance and efficient resource management.',
    offerHeading: 'What We Offer',
    offerings: [
      'Cloud Architecture & Deployment',
      'Cloud Infrastructure Management',
      'Cloud Migration',
      'DevOps & Automation',
      'Containerisation & Orchestration',
      'Infrastructure Security & Optimisation',
    ],
  },
  {
    number: '03',
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence & Data Solutions',
    category: 'AI & Data Science',
    icon: Cpu,
    image: '/images/services/ai-data.webp',
    imagePosition: '72% center',
    copy: 'We apply artificial intelligence, machine learning and data technologies to develop intelligent solutions that automate processes, improve decision-making and unlock new possibilities.',
    offerHeading: 'What We Offer',
    offerings: [
      'AI Application Development',
      'Machine Learning Solutions',
      'Intelligent Automation',
      'Data Engineering & Analytics',
      'AI Integration & Deployment',
      'Computer Vision & Intelligent Systems',
    ],
  },
  {
    number: '04',
    id: 'it-consultancy',
    title: 'Strategic IT Consultancy',
    category: 'Strategy & Advisory',
    icon: TrendingUp,
    image: '/images/services/it-consultancy.webp',
    imagePosition: '30% center',
    copy: 'We help organisations make informed technology decisions, modernise their operations and identify opportunities to use technology more effectively. Our approach combines technical expertise with an understanding of business needs.',
    offerHeading: 'What We Offer',
    offerings: [
      'IT Strategy & Advisory',
      'Digital Transformation',
      'Technology Assessment',
      'Systems Integration Planning',
      'Infrastructure Advisory',
      'Technical Project Consultation',
    ],
  },
  {
    number: '05',
    id: 'research-development',
    title: 'Research & Development',
    category: 'Applied Research',
    icon: FlaskConical,
    image: '/images/services/research-development.webp',
    imagePosition: 'center 35%',
    copy: 'We explore emerging technologies, conduct applied research and experiment with new approaches to solving complex technological challenges. Our research focuses on advancing intelligent systems and developing practical applications for emerging technologies.',
    offerHeading: 'What We Explore',
    offerings: [
      'Artificial Intelligence Research',
      'Machine Learning & Neural Architectures',
      'Edge AI & Intelligent Computing',
      'Robotics & Autonomous Systems',
      'Computer Vision',
      'Emerging Technology Prototyping',
    ],
  },
  {
    number: '06',
    id: 'software-solutions',
    title: 'Ready-to-Deploy Software Solutions',
    category: 'Ready-to-Deploy Products',
    icon: Boxes,
    image: '/images/services/software-solutions.webp',
    imagePosition: 'center center',
    copy: 'We develop adaptable software products and platforms designed to address practical business and institutional needs. Our solutions help organisations adopt technology without having to build every system from scratch.',
    offerHeading: 'What We Offer',
    offerings: [
      'Business Software Solutions',
      'SaaS Platforms',
      'Enterprise Applications',
      'Workflow Automation Systems',
      'Digital Management Platforms',
      'Customisable Software Products',
    ],
  },
];

export default function ServicesPage() {
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'TechVerge Africa Ltd Technology Services',
    url: 'https://techverge.africa/services',
    itemListElement: coreServices.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: svc.title,
        description: svc.copy,
        serviceType: svc.category,
        url: `https://techverge.africa/services#${svc.id}`,
        provider: { '@id': 'https://techverge.africa/#organization' },
        areaServed: ['Ghana', 'Africa', 'Worldwide'],
      },
    })),
  };

  return (
    <div className="flex flex-col w-full bg-surface-1 text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      {/* ── HEADER ── */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-surface-1 border-b border-line">
        {/* Brand cover motif, faint, behind the page title */}
        <BrandStripes className="absolute -top-10 -right-48 h-[calc(100%+80px)] w-[620px] hidden lg:block" opacity={0.12} />
        <div className="relative container-site">
          <div className="max-w-3xl">
            <span className="accent-line" aria-hidden="true" />
            <span className="eyebrow mb-3">
              Our Services
            </span>
            <h1 className="text-h1 mb-4">
              Technology Solutions.{' '}
              <span className="text-action-primary">Engineering Excellence.</span>
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed font-medium">
              We combine research, engineering and innovation to deliver technology solutions that help businesses and institutions solve complex challenges, improve operations and embrace new opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* ── THE CORE SERVICE CARDS ── */}
      <section className="py-16 md:py-24 bg-surface-0 border-b border-line">
        <div className="container-site space-y-20">
          {coreServices.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 1;

            return (
              <div
                key={service.id}
                id={service.id}
                data-reveal
                className="bg-surface-1 border border-line rounded-card overflow-hidden transition-shadow scroll-mt-28"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  
                  {/* Visual Image Column */}
                  <div
                    className={`relative min-h-[260px] sm:min-h-[320px] lg:min-h-full lg:col-span-5 bg-surface-2 ${ isEven ? 'lg:order-2' : '' }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover"
                      style={{ objectPosition: service.imagePosition }}
                    />
                    <div className="tv-photo-fade" aria-hidden="true" />
                  </div>

                  {/* Content Column */}
                  <div
                    className={`p-8 sm:p-10 lg:p-12 lg:col-span-7 flex flex-col justify-between ${ isEven ? 'lg:order-1' : '' }`}
                  >
                    <div className="space-y-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-button ${tone(index).tile} flex items-center justify-center shrink-0`}>
                          <Icon strokeWidth={1.75} size={24} />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-[0.08em] text-action-primary block">
                            {service.category}
                          </span>
                          <span className="text-sm text-ink-muted">
                            Core Discipline {service.number} / {String(coreServices.length).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      <h2 className="text-h2">
                        {service.title}
                      </h2>

                      <p className="text-ink-muted text-base leading-relaxed">
                        {service.copy}
                      </p>

                      {/* Offerings Grid */}
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-ink mb-3">
                          {service.offerHeading}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.offerings.map((item) => (
                            <div
                              key={item}
                              className="p-3 rounded-button bg-surface-0 border border-line text-xs font-semibold text-ink flex items-center gap-2.5"
                            >
                              <CheckCircle2 strokeWidth={1.75} size={15} className="text-brand-green-deep shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 mt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
                      <span className="text-sm text-ink-muted">
                        Production-grade delivery with SLA guarantees
                      </span>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-button bg-action-primary text-white font-bold text-xs hover:bg-action-hover transition-colors"
                      >
                        <span>Request Architecture Scope</span>
                        <ArrowRight strokeWidth={1.75} size={14} />
                      </Link>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── FINAL SERVICES CTA ── */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-brand-midnight text-center">
        {/* The network render, under a Deep Navy veil so white text stays at AA contrast */}
        <Image
          src="/images/cloud-network.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/85 via-brand-midnight/80 to-brand-midnight/95" aria-hidden="true" />
        <div data-reveal className="relative container-site max-w-4xl">
          <span className="accent-line mx-auto" aria-hidden="true" />
          <h2 className="text-h2 md:text-fs-h1 text-white mb-4">
            Let&apos;s Build Something That Matters.
          </h2>
          <p className="text-white/85 text-base sm:text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
            Whether you&apos;re looking to develop a new product, modernise your infrastructure, explore artificial intelligence or solve a complex technology challenge, TechVerge Africa is ready to work with you.
          </p>
          <p className="text-brand-green-bright font-semibold text-sm sm:text-base mb-10">
            Let&apos;s discuss your next project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-button bg-action-primary text-white font-bold text-sm hover:bg-action-hover transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowRight strokeWidth={1.75} size={16} />
            </Link>
            <a
              href="https://wa.me/233591507448?text=Hello%20Techverge%20Africa!%20I%20would%20like%20to%20consult%20on%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-button bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/30 transition-colors duration-150"
            >
              <span>WhatsApp Direct Line</span>
              <ArrowUpRight strokeWidth={1.75} size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
