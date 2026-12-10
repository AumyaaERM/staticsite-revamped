/**
 * CERT-In announcement bar – place directly above <Navbar />.
 * Dismissal is remembered for the browser session.
 */
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'certin-topbar-dismissed';

const wasDismissed = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

export function CertInTopBar() {
  const [visible, setVisible] = useState(() => !wasDismissed());
  const ref = useRef<HTMLElement>(null);

  // Exposes the bar height as --topbar-h (used to offset the fixed mobile menu in Navbar).
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!visible || !el) return;
    const set = () => root.style.setProperty('--topbar-h', `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--topbar-h');
    };
  }, [visible]);

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <section
      ref={ref}
      aria-label="CERT-In announcement"
      className="relative bg-[#171717] px-4 text-white sm:px-6"
      style={{ borderBottom: '1px solid rgba(252,212,33,0.3)' }}
    >
      {/* right padding reserves room for the dismiss button so content centres cleanly */}
      <div className="mx-auto flex min-h-12 max-w-7xl items-center justify-center gap-3 py-2 pr-10 sm:gap-4 sm:py-2.5">
        <span
          aria-hidden
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FCD421] text-black"
        >
          <ShieldCheck className="h-4 w-4" strokeWidth={2.25} />
        </span>

        <span
          className="hidden shrink-0 rounded-full border border-[#FCD421]/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FCD421] md:inline-block"
          style={{ fontFamily: 'Days One, sans-serif' }}
        >
          Milestone
        </span>

        <p className="m-0 text-[12.5px] leading-snug text-gray-200 sm:text-sm">
          Aumyaa is now a <strong className="font-bold text-[#FCD421]">CERT-In Empanelled</strong> Information
          Security Auditing Organisation.
        </p>

        <Link
          to="/contact"
          style={{ color: '#fff' }}
          className="group hidden shrink-0 items-center gap-1.5 text-sm font-semibold no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCD421] sm:inline-flex"
        >
          <span className="border-b border-[#FCD421] pb-px transition-colors group-hover:text-[#FCD421]">
            Contact us
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#FCD421] transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>

      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        style={{ backgroundColor: 'transparent', border: 0, color: '#fff', padding: 0 }}
        className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#FCD421] sm:right-3"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </section>
  );
}

export default CertInTopBar;
