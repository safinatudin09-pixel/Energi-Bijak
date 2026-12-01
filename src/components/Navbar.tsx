import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onNavigatePledge: () => void;
}

const NAV_LINKS = [
  { href: '#gerakan', label: 'Gerakan' },
  { href: '#pilar-aksi', label: 'Pilar Aksi' },
  { href: '#kalkulator', label: 'Kalkulator' },
  { href: '#dampak', label: 'Dampak' },
];

export function Navbar({ onNavigatePledge }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#F6F8F5]/95 backdrop-blur-sm border-b border-[#DCE2D8]">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        <a
          href="#gerakan"
          className="font-display text-xl font-bold tracking-tight text-[#14221B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166534]"
        >
          Energi Bijak
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F4E45]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#14221B] hover:underline underline-offset-8 decoration-[#166534] decoration-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#166534]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigatePledge}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
          >
            Ikut Ikrar
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#14221B] hover:bg-[#E7ECE4] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#F6F8F5] border-b border-[#DCE2D8] px-5 py-4 space-y-2">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-2 text-base font-medium text-[#14221B] hover:bg-[#E7ECE4] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#DCE2D8]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigatePledge();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-lg transition-colors cursor-pointer"
            >
              Ikut Ikrar
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
