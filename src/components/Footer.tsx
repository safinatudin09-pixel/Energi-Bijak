interface FooterProps {
  onOpenChatbot: () => void;
}

export function Footer({ onOpenChatbot }: FooterProps) {
  return (
    <footer className="border-t border-[#DCE2D8] bg-[#EEF2EC] py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-[#D5DDD0]">
          <div className="max-w-sm">
            <a
              href="#gerakan"
              className="font-display text-lg font-bold tracking-tight text-[#14221B]"
            >
              Energi Bijak
            </a>
            <p className="mt-2 text-sm text-[#46594E] leading-relaxed">
              Hemat Energi, Selamatkan Bumi. Inisiatif edukasi publik untuk kebiasaan penggunaan
              listrik yang efisien di rumah tangga, sekolah, dan tempat kerja di Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6 text-sm">
            <div className="space-y-2">
              <p className="font-semibold text-[#14221B]">Navigasi</p>
              <ul className="space-y-1.5 text-[#46594E]">
                <li>
                  <a href="#gerakan" className="hover:text-[#14221B] transition-colors">
                    Gerakan
                  </a>
                </li>
                <li>
                  <a href="#pilar-aksi" className="hover:text-[#14221B] transition-colors">
                    Pilar Aksi
                  </a>
                </li>
                <li>
                  <a href="#kalkulator" className="hover:text-[#14221B] transition-colors">
                    Kalkulator
                  </a>
                </li>
                <li>
                  <a href="#dampak" className="hover:text-[#14221B] transition-colors">
                    Dampak
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#14221B]">Partisipasi</p>
              <ul className="space-y-1.5 text-[#46594E]">
                <li>
                  <a href="#ikrar" className="hover:text-[#14221B] transition-colors">
                    Ikut Ikrar Hemat
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenChatbot}
                    className="hover:text-[#14221B] transition-colors cursor-pointer"
                  >
                    Tanya Asisten Energi
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:halo@energibijak.id"
                    className="hover:text-[#14221B] transition-colors"
                  >
                    halo@energibijak.id
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5A6B60]">
          <p>&copy; 2026 Kampanye Energi Bijak Indonesia. Seluruh panduan terbuka untuk edukasi.</p>
          <p>Hemat Energi, Selamatkan Bumi</p>
        </div>
      </div>
    </footer>
  );
}
