/**
 * Aumyaa – CERT-In Empanelled announcement (homepage).
 *
 * 1. Save as  src/pages/Home/sections/CertInBanner.tsx
 * 2. Put the logo at  public/images/home/cert-in-logo.png
 * 3. In src/pages/Home/index.tsx:
 *      import { CertInBanner } from './sections/CertInBanner';
 *      ...
 *      <HeroSectionHome />
 *      <CertInBanner />      // <- directly under the hero
 *      <WhoWeAreHome />
 *
 * Uses only react-router-dom + lucide-react (both already in package.json).
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ClipboardCheck, Layers, LockKeyhole, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const YELLOW = '#FCD421';
const YELLOW_DARK = '#C9A800';
const headingFont = { fontFamily: 'Days One, sans-serif' };

const PILLARS: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: 'Security Assurance' },
  { icon: ClipboardCheck, label: 'Regulatory Compliance' },
  { icon: LockKeyhole, label: 'Cybersecurity Advisory' },
  { icon: Layers, label: 'Digital Resilience' },
];

export const CertInBanner: React.FC = () => (
  <section
    aria-labelledby="certin-title"
    className="bg-white py-10 md:py-16 px-4 sm:px-6 md:px-12"
  >
    <div
      className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-3xl bg-white"
      style={{ border: `3px dotted ${YELLOW}` }}
    >
      {/* soft yellow glow, same warm tone as the site's tiles */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-40 blur-3xl"
        style={{ background: YELLOW }}
      />

      {/* ───────── Top: announcement + badge ───────── */}
      <div className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-12 items-center p-6 sm:p-10 lg:p-14">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <p
            className="inline-flex items-center gap-3 m-0 mb-4 text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.14em]"
            style={{ ...headingFont, color: YELLOW_DARK }}
          >
            <span aria-hidden className="hidden sm:inline-block w-7 h-[2px]" style={{ background: YELLOW }} />
            A New Milestone for Aumyaa
          </p>

          <h2
            id="certin-title"
            className="m-0 text-[26px] sm:text-4xl lg:text-[42px] font-bold leading-[1.15] text-black"
            style={headingFont}
          >
            Aumyaa is now{' '}
            <span className="bg-[#FCD421] px-2 rounded-md box-decoration-clone">CERT-In Empanelled</span>
          </h2>

          <p className="mt-5 mb-0 text-base sm:text-lg leading-relaxed text-gray-700 max-w-xl mx-auto lg:mx-0">
            <strong className="text-black">Aumyaa Consulting Services LLP</strong> is now a CERT-In empanelled
            Information Security Auditing Organisation. This milestone reinforces our commitment to
            cybersecurity excellence, information security assurance, regulatory compliance and digital
            resilience.
          </p>

          {/* <Link
            to="/contact"
            className="group mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-black px-6 py-3.5 text-sm md:text-base font-bold no-underline transition-all hover:-translate-y-0.5"
            style={{ ...headingFont, color: YELLOW, boxShadow: `0 6px 0 0 ${YELLOW}` }}
          >
            Talk to our security team
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link> */}
        </div>

        {/* Badge */}
        <div className="flex justify-center">
          <div
            className="relative w-full max-w-md rounded-3xl bg-white px-6 py-8 sm:px-8 text-center shadow-[0_24px_50px_-24px_rgba(0,0,0,0.35)]"
            style={{ border: `2px solid ${YELLOW}` }}
          >
            <span
              aria-hidden
              className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full"
              style={{ background: YELLOW, boxShadow: '0 0 0 4px #fff' }}
            >
              <Award className="w-5 h-5 text-black" />
            </span>

            <img
              src="/images/home/cert-in-logo.png"
              alt="CERT-In – Handling Computer Security Incidents"
              loading="lazy"
              decoding="async"
              width={645}
              height={156}
              className="mx-auto mt-2 w-[220px] sm:w-[260px] h-auto"
            />

            <div aria-hidden className="mx-auto my-5 h-px w-4/5 bg-black/15" />

            <p className="m-0 text-xl sm:text-2xl font-bold text-black" style={headingFont}>
              CERT-In Empanelled
            </p>
            <p className="m-0 mt-2 text-[13px] sm:text-sm font-bold uppercase tracking-wide text-gray-700">
              Information Security Auditing Organisation
            </p>
          </div>
        </div>
      </div>

      {/* ───────── Pillars ───────── */}
      <ul className="relative grid grid-cols-2 lg:grid-cols-4 list-none m-0 p-0 border-t border-black/10">
        {PILLARS.map(({ icon: Icon, label }, i) => (
          <li
            key={label}
            className={`flex flex-col items-center gap-3 px-4 py-6 text-center transition-colors hover:bg-[#FCD421]/15 ${
              i % 2 === 1 ? 'border-l border-black/10' : ''
            } ${i > 0 ? 'lg:border-l lg:border-black/10' : ''} ${i >= 2 ? 'border-t border-black/10 lg:border-t-0' : ''}`}
          >
            <span
              className="flex items-center justify-center w-12 h-12 rounded-xl"
              style={{ background: '#FFF6C2', border: `1px solid ${YELLOW}` }}
            >
              <Icon className="w-6 h-6 text-black" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="text-sm md:text-[15px] font-bold text-black leading-snug">{label}</span>
          </li>
        ))}
      </ul>

      {/* ───────── Gratitude + tagline ───────── */}
      <div className="relative px-6 sm:px-10 pb-8 pt-6 text-center border-t border-black/10">
        <p className="m-0 mx-auto max-w-2xl text-sm md:text-base text-gray-700">
          We extend our sincere gratitude to our team, clients and stakeholders for their continued trust and
          support.
        </p>
        <p
          className="mt-5 mb-0 mx-auto w-fit max-w-full rounded-full px-5 py-2.5 text-sm md:text-base italic font-semibold text-black"
          style={{ background: YELLOW }}
        >
          Moving forward with confidence, commitment and purpose.
        </p>
      </div>
    </div>
  </section>
);

export default CertInBanner;
