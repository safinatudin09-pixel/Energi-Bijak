import { ArrowRight, Leaf } from 'lucide-react';
import { useState } from 'react';
import { CAMPAIGN_METRICS, HERO_IMAGE } from '../data/campaignData';

interface HeroSectionProps {
  onStartPledge: () => void;
  onOpenCalculator: () => void;
  pledgeCount: number;
}

export function HeroSection({
  onStartPledge,
  onOpenCalculator,
  pledgeCount,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="gerakan" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#46594E] tracking-normal mb-5">
                <span>Kampanye Nasional Efisiensi Energi</span>
                <span aria-hidden="true" className="mx-2 text-[#9AA99F]">
                  ·
                </span>
                <span>Indonesia 2026</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#14221B] leading-[1.08] max-w-xl"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)' }}
              >
                Hemat Energi, Selamatkan Bumi.
              </h1>

              <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#3F4E45] max-w-xl">
                Setiap kilowatt-jam listrik yang tidak terbuang di rumah, ruang kelas, dan kantor
                secara langsung menekan emisi pembangkit batu bara sekaligus menurunkan tagihan PLN
                bulanan Anda.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onStartPledge}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                >
                  <span>Mulai Ikrar Hemat</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="inline-flex items-center gap-1.5 py-2.5 px-1 text-sm sm:text-base font-semibold text-[#14221B] hover:text-[#166534] underline underline-offset-8 decoration-[#14221B]/30 hover:decoration-[#166534] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hitung Penghematanmu
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#DCE2D8] flex flex-wrap items-center justify-between gap-4 text-sm text-[#46594E]">
              <span>
                Komitmen publik aktif:{' '}
                <strong className="font-mono tabular-nums text-[#14221B] font-semibold">
                  {pledgeCount.toLocaleString('id-ID')}
                </strong>{' '}
                keluarga &amp; institusi
              </span>
              <span className="text-xs text-[#5A6B60]">
                Panduan terbuka · Gratis digunakan komunitas
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#DCE2D8] bg-[#E5ECE3]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Hunian modern hemat energi di Indonesia dengan panel surya atap, kisi kayu ventilasi silang, dan pencahayaan matahari alami"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E4ECE2] via-[#EEF3EC] to-[#D6E4D4]">
                  <Leaf className="w-10 h-10 text-[#166534] mb-3" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-[#14221B]">
                    Hunian &amp; Komunitas Energi Bijak
                  </p>
                  <p className="text-sm text-[#46594E] mt-1 max-w-xs">
                    Pencahayaan alami, ventilasi silang, dan pemanfaatan tenaga surya atap.
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101C16]/85 via-[#101C16]/45 to-transparent p-6 pt-14 text-white">
                <p className="text-xs text-white/80 tracking-normal">
                  Arsitektur Tropis Efisien · Panel Surya Atap &amp; Ventilasi Alami
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-white">
                  Desain rumah hemat energi memangkas beban pendingin hingga 35% di iklim tropis.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-10 border-t border-[#DCE2D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAMPAIGN_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold tracking-tight text-[#14221B]">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#14221B]">{metric.label}</p>
              <p className="text-xs text-[#54665B] leading-relaxed">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
