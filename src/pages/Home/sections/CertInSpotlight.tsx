import { ArrowUpRight, ClipboardCheck, Layers, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const focusAreas = [
  { icon: ShieldCheck, title: 'Security assurance', description: 'Protecting information and strengthening confidence.' },
  { icon: ClipboardCheck, title: 'Regulatory compliance', description: 'Supporting a thoughtful approach to compliance.' },
  { icon: Layers, title: 'Digital resilience', description: 'Helping organisations move forward with confidence.' },
];

export function CertInSpotlight() {
  return (
    <section aria-labelledby="cert-in-spotlight-title" className="bg-[#FAF9F5] px-4 py-12 text-[#191919] sm:px-6 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="m-0 text-sm font-bold uppercase tracking-[0.12em] text-[#705900]">A new milestone</p>
            <h2 id="cert-in-spotlight-title" className="mb-0 mt-4 text-3xl leading-tight sm:text-4xl lg:text-[42px]" style={{ fontFamily: 'Days One, sans-serif' }}>
              Stronger security.<br />Lasting confidence.
            </h2>
            <div aria-hidden="true" className="mt-6 h-1.5 w-20 rounded-full bg-[#FCD421]" />
          </div>
          <div className="border-l-4 border-[#FCD421] pl-5 sm:pl-7">
            <p className="m-0 text-lg font-bold leading-snug sm:text-xl">Aumyaa Consulting Services LLP is now a CERT-In empanelled Information Security Auditing Organisation.</p>
            <p className="mb-0 mt-4 max-w-2xl text-base leading-relaxed text-gray-700">This milestone reinforces our commitment to cybersecurity excellence and the trust our clients place in us.</p>
            <Link to="/contact" className="mt-5 inline-flex min-h-12 items-center gap-2 font-bold !text-black underline decoration-[#D3A900] decoration-2 underline-offset-4 hover:decoration-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">
              Connect with our team <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <ul className="mb-0 mt-10 grid list-none gap-3 p-0 md:grid-cols-3 md:gap-4">
          {focusAreas.map(({ icon: Icon, title, description }) => (
            <li key={title} className="rounded-xl border border-[#E6E2D3] bg-white p-6">
              <Icon className="h-7 w-7 text-[#191919]" strokeWidth={1.7} aria-hidden="true" />
              <h3 className="mb-0 mt-5 text-lg font-bold">{title}</h3>
              <p className="mb-0 mt-2 text-base leading-relaxed text-gray-700">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CertInSpotlight;
