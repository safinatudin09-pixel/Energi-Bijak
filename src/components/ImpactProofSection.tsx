import { Building2 } from 'lucide-react';
import { useState } from 'react';
import { CASE_STUDIES, TESTIMONIALS } from '../data/campaignData';

export function ImpactProofSection() {
  const [schoolImgFailed, setSchoolImgFailed] = useState(false);

  return (
    <section id="dampak" className="py-16 sm:py-24 bg-[#14221B] text-[#F2F6F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#A3B6A9]">
            Bukti Dampak Lapangan · Sekolah, Kantor &amp; Warga
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Hasil nyata dari komunitas yang menerapkan panduan Energi Bijak.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {CASE_STUDIES.map((study, idx) => {
            const isPhotoStudy = Boolean(study.image);
            return (
              <article
                key={study.id}
                className={`rounded-2xl border border-white/12 bg-[#1B2D24] overflow-hidden flex flex-col justify-between ${
                  idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                {isPhotoStudy && study.image && (
                  <div className="relative h-60 sm:h-64 w-full bg-[#22382D]">
                    {!schoolImgFailed ? (
                      <img
                        src={study.image}
                        alt={study.imageAlt || study.organization}
                        referrerPolicy="no-referrer"
                        onError={() => setSchoolImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#22382D]">
                        <Building2 className="w-8 h-8 text-[#A7E3B8] mb-2" aria-hidden="true" />
                        <span className="text-sm font-medium text-white">{study.organization}</span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14221B]/90 via-[#14221B]/40 to-transparent px-6 pb-4 pt-12">
                      <p className="text-xs text-[#D3E0D7]">
                        <span>{study.location}</span>
                        <span aria-hidden="true" className="mx-2 text-white/40">
                          ·
                        </span>
                        <span>{study.timeframe}</span>
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                  <div>
                    {!isPhotoStudy && (
                      <p className="text-xs text-[#A3B6A9] mb-3">
                        <span>{study.location}</span>
                        <span aria-hidden="true" className="mx-2 text-white/30">
                          ·
                        </span>
                        <span>{study.timeframe}</span>
                      </p>
                    )}

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {study.organization}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                      <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#A7E3B8]">
                        {study.headlineMetric}
                      </span>
                      <span className="font-mono tabular-nums text-sm text-[#D6E3DA]">
                        {study.secondaryMetric}
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#C9D7CE]">
                      {study.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 divide-y divide-white/8">
                    {study.breakdown.map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="text-[#A3B6A9]">{row.label}</span>
                        <span className="font-mono tabular-nums text-white text-right">
                          {row.before !== '—' ? `${row.before} → ${row.after}` : row.after}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 pt-10 border-t border-white/12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between space-y-5 pr-0 md:pr-6"
            >
              <blockquote className="text-base leading-relaxed text-[#E3ECE6]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-4 border-t border-white/10 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-[#A3B6A9]">
                    {item.role} · {item.organization}
                  </p>
                </div>
                <p className="text-xs font-mono tabular-nums text-[#A7E3B8]">{item.outcome}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
