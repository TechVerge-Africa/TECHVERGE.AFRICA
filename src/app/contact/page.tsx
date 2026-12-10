import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from './ContactForm';
import { Mail, Phone, MapPin, MessageSquare, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { BrandStripes } from '@/components/Brand';

export const metadata: Metadata = {
  title: { absolute: 'Contact TechVerge Africa | Technology & Innovation Ghana' },
  description:
    'Contact TechVerge Africa Ltd in Ghana for technology solutions, software engineering, AI development, research collaborations and strategic partnerships.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact TechVerge Africa | Technology & Innovation Ghana',
    description:
      'Contact TechVerge Africa Ltd in Ghana for technology solutions, software engineering, AI development, research collaborations and strategic partnerships.',
    url: 'https://techverge.africa/contact',
  },
  twitter: {
    title: 'Contact TechVerge Africa | Technology & Innovation Ghana',
    description:
      'Contact TechVerge Africa Ltd in Ghana for technology solutions, software engineering, AI development, research collaborations and strategic partnerships.',
  },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-surface-1 text-ink">
      {/* ── HEADER ── */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-surface-1 border-b border-line">
        {/* Brand cover motif, faint, behind the page title */}
        <BrandStripes className="absolute -top-10 -right-48 h-[calc(100%+80px)] w-[620px] hidden lg:block" opacity={0.12} />
        <div className="relative container-site">
          <div className="max-w-3xl">
            <span className="accent-line" aria-hidden="true" />
            <span className="eyebrow mb-3">
              Get in Touch
            </span>
            <h1 className="text-h1 mb-6">
              Let&apos;s Build Something <span className="text-action-primary">That Matters.</span>
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed">
              Have a project in mind, a technology challenge to solve, or an idea worth exploring? We&apos;d love to hear from you. Connect with TechVerge Africa Ltd to discuss business opportunities, technology solutions, research or potential collaborations.
            </p>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 md:py-24 bg-surface-0 border-b border-line">
        <div className="container-site">
          {/* Inquiry Focus Summary Cards */}
          <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 lg:mb-16">
            <div className="p-6 rounded-card bg-surface-1 border border-line border-t-4 border-t-brand-blue">
              <h2 className="text-base font-bold text-ink mb-1.5">
                Business &amp; Enterprise Solutions
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Develop custom technology, streamline operations, and modernise your digital infrastructure.
              </p>
            </div>
            <div className="p-6 rounded-card bg-surface-1 border border-line border-t-4 border-t-brand-green">
              <h2 className="text-base font-bold text-ink mb-1.5">
                Research &amp; Innovation
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Explore emerging technologies, conduct applied research, and build intelligent solutions.
              </p>
            </div>
            <div className="p-6 rounded-card bg-surface-1 border border-line border-t-4 border-t-brand-orange">
              <h2 className="text-base font-bold text-ink mb-1.5">
                Partnerships &amp; Collaborations
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Partner with us across organisations, institutions, and research teams for lasting impact.
              </p>
            </div>
          </div>

          <div data-reveal-group className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Left: Contact Info & Value Props (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <h2 className="text-h2 mb-4">
                  Let&apos;s Start a Conversation
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  Whether you&apos;re looking to develop a digital product, explore AI solutions, strengthen your infrastructure or collaborate on emerging technologies, our team is ready to hear from you.
                </p>
              </div>

              {/* Direct Channels Card */}
              <div className="p-6 rounded-card bg-surface-1 border border-line space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-button bg-brand-blue/10 border border-brand-blue/20 text-action-primary flex items-center justify-center shrink-0">
                    <Mail strokeWidth={1.75} size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase text-ink-muted font-semibold block">
                      Email Inquiries
                    </span>
                    <a
                      href="mailto:info@techverge.africa"
                      className="inline-block py-3 -my-3 text-sm font-bold text-ink hover:text-action-primary transition-colors"
                    >
                      info@techverge.africa
                    </a>
                    <p className="text-sm text-ink-muted mt-0.5">24-hour response guarantee</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-button bg-brand-green/15 border border-brand-green/30 text-brand-green-deep flex items-center justify-center shrink-0">
                    <Phone strokeWidth={1.75} size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase text-ink-muted font-semibold block">
                      Direct Lines &amp; WhatsApp
                    </span>
                    <div className="text-sm font-bold text-ink space-y-0.5">
                      <p>+233 59 150 7448</p>
                      <p>+233 24 981 9285</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-button bg-brand-orange/15 border border-brand-orange/30 text-brand-orange-deep flex items-center justify-center shrink-0">
                    <MapPin strokeWidth={1.75} size={18} />
                  </div>
                  <div>
                    <span className="text-xs uppercase text-ink-muted font-semibold block">
                      Headquarters
                    </span>
                    <p className="text-sm font-bold text-ink leading-snug">
                      Kumasi, Ghana
                    </p>
                    <p className="text-sm text-ink-muted mt-0.5">Ashanti Region &middot; West Africa</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Callout */}
              <div className="flex-1 flex flex-col justify-center p-6 rounded-card bg-brand-green/10 border border-brand-green/30 gap-3">
                <div className="flex items-center gap-2 text-brand-green-deep font-bold text-sm">
                  <MessageSquare strokeWidth={1.75} size={16} className="text-brand-green-deep" />
                  <span>Prefer rapid messaging?</span>
                </div>
                <p className="text-sm text-ink leading-relaxed">
                  Start a direct chat with our engineering lead via WhatsApp for quick project scoping and preliminary feasibility questions.
                </p>
                <a
                  href="https://wa.me/233591507448?text=Hello%20Techverge%20Africa!%20I%20would%20like%20to%20discuss%20a%20new%20technology%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-button bg-action-primary hover:bg-action-hover text-white font-bold text-sm transition-colors"
                >
                  <span>Chat on WhatsApp (+233 59 150 7448)</span>
                  <ArrowUpRight strokeWidth={1.75} size={14} />
                </a>
              </div>
            </div>

            {/* Right: Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-surface-1 border border-line rounded-card p-6 sm:p-10">
              <div className="mb-8">
                <h3 className="text-h3">
                  Send Us a Message
                </h3>
                <p className="text-sm sm:text-base text-ink-muted mt-1 leading-relaxed">
                  Have a question or want to discuss an opportunity? Complete the form below and our team will get back to you.
                </p>
              </div>

              <ContactForm />
            </div>

            {/* Consultation hub banner, full width under both columns */}
            <div className="relative h-48 sm:h-56 lg:col-span-12 w-full rounded-card overflow-hidden border border-line bg-surface-2">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop"
                alt="Techverge Africa engineering consultation center"
                fill
                sizes="(min-width: 1200px) 1152px, 100vw"
                className="object-cover object-[center_60%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-midnight/90 via-brand-midnight/70 to-brand-midnight/40 sm:bg-gradient-to-r sm:via-brand-midnight/45 sm:to-transparent" />
              <div className="absolute inset-y-0 left-6 sm:left-10 right-6 flex flex-col justify-center text-white">
                <span className="text-xs uppercase tracking-[0.08em] text-brand-green-bright font-bold block mb-0.5">
                  Consultation &amp; Scoping Hub
                </span>
                <p className="font-heading text-h3 sm:text-fs-h2 font-semibold text-white">
                  On-Site &amp; Pan-African Remote Deployments
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
