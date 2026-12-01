import { ArrowUpRight, Sun } from 'lucide-react';
import { useState } from 'react';
import {
  ACTION_PILLARS,
  PILLAR_FILTERS,
  type ActionPillar,
  type PillarCategory,
} from '../data/campaignData';

interface PillarsSectionProps {
  onAskChatbot: (prompt: string) => void;
}

function AcCurveVisual() {
  const temps = [
    { temp: '19°C', load: '100%', pct: 100, optimal: false },
    { temp: '22°C', load: '84%', pct: 84, optimal: false },
    { temp: '25°C', load: '66%', pct: 66, optimal: true },
    { temp: '26°C', load: '60%', pct: 60, optimal: false },
  ];

  return (
    <div className="mt-6 pt-5 border-t border-[#DCE2D8] space-y-3" aria-label="Perbandingan beban daya AC berdasarkan suhu">
      <div className="flex items-center justify-between text-xs text-[#54665B]">
        <span>Setelan Suhu</span>
        <span>Beban Kompresor</span>
      </div>
      {temps.map((row) => (
        <div key={row.temp} className="space-y-1">
          <div className="flex items-center justify-between text-xs font-mono tabular-nums">
            <span className={row.optimal ? 'font-semibold text-[#166534]' : 'text-[#3F4E45]'}>
              {row.temp} {row.optimal ? '(Disarankan)' : ''}
            </span>
            <span className={row.optimal ? 'font-semibold text-[#166534]' : 'text-[#54665B]'}>
              {row.load}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-[#E5ECE3] overflow-hidden">
            <div
              className={`h-full rounded-full ${row.optimal ? 'bg-[#166534]' : 'bg-[#8CA394]'}`}
              style={{ width: `${row.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function StandbyWattsVisual() {
  const devices = [
    { name: 'Set-Top Box & Router', watt: '14 W', yearly: '122 kWh/thn' },
    { name: 'Televisi LED Siaga', watt: '6 W', yearly: '52 kWh/thn' },
    { name: 'Penanak Nasi (Warm)', watt: '38 W', yearly: '166 kWh/thn' },
    { name: '3 Charger Tertancap', watt: '4 W', yearly: '35 kWh/thn' },
  ];

  return (
    <div className="mt-6 pt-5 border-t border-[#DCE2D8]">
      <div className="flex items-center justify-between text-xs text-[#54665B] pb-2">
        <span>Perangkat Siaga</span>
        <span>Daya · Estimasi/Thn</span>
      </div>
      <div className="divide-y divide-[#E7ECE4]">
        {devices.map((item) => (
          <div
            key={item.name}
            className="py-2 flex items-center justify-between gap-3 text-xs"
          >
            <span className="text-[#27382F] font-medium truncate">{item.name}</span>
            <span className="font-mono tabular-nums text-[#46594E] whitespace-nowrap shrink-0">
              {item.watt} · {item.yearly}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PillarCard({
  pillar,
  onAskChatbot,
}: {
  pillar: ActionPillar;
  onAskChatbot: (prompt: string) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const isWide = pillar.span === 'wide';

  return (
    <article
      className={`bg-white border border-[#DCE2D8] rounded-2xl overflow-hidden flex flex-col ${
        isWide ? 'lg:col-span-2 lg:flex-row' : 'lg:col-span-1'
      }`}
    >
      {pillar.image && (
        <div
          className={`relative bg-[#E5ECE3] shrink-0 ${
            isWide ? 'lg:w-[44%] min-h-[220px] lg:min-h-full' : 'h-48 w-full'
          }`}
        >
          {!imgFailed ? (
            <img
              src={pillar.image}
              alt={pillar.imageAlt || pillar.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E4ECE2] to-[#D4E2D2]">
              <Sun className="w-8 h-8 text-[#166534] mb-2" aria-hidden="true" />
              <span className="text-xs font-medium text-[#14221B]">{pillar.title}</span>
            </div>
          )}
        </div>
      )}

      <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
        <div>
          <p className="text-xs font-medium text-[#54665B]">{pillar.categoryLabel}</p>
          <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#14221B]">
            <span className="font-mono tabular-nums text-[#166534] mr-2">{pillar.number}</span>
            {pillar.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3F4E45]">
            {pillar.summary}
          </p>

          {pillar.visualType === 'ac-curve' && <AcCurveVisual />}
          {pillar.visualType === 'standby-watts' && <StandbyWattsVisual />}

          {!pillar.visualType && (
            <ul className="mt-5 space-y-2 border-t border-[#E7ECE4] pt-4">
              {pillar.actionTips.map((tip) => (
                <li key={tip} className="text-sm text-[#2E3E35] flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#E7ECE4] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono tabular-nums font-medium text-[#166534]">
            {pillar.impactStat}
          </span>
          <button
            type="button"
            onClick={() => onAskChatbot(pillar.chatPrompt)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#14221B] hover:text-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Tanya Asisten</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function PillarsSection({ onAskChatbot }: PillarsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PillarCategory>('semua');

  const filteredPillars =
    activeFilter === 'semua'
      ? ACTION_PILLARS
      : ACTION_PILLARS.filter((item) => item.category === activeFilter);

  return (
    <section id="pilar-aksi" className="py-16 sm:py-24 border-t border-[#DCE2D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#46594E]">
              Empat Pilar Aksi · Kebiasaan Harian Berdampak Nyata
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14221B]">
              Langkah terukur untuk memangkas pemborosan listrik.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori pilar aksi"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E7ECE4] rounded-xl self-start lg:self-auto"
          >
            {PILLAR_FILTERS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-white text-[#14221B] shadow-xs'
                      : 'text-[#46594E] hover:text-[#14221B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredPillars.map((pillar) => (
            <PillarCard key={pillar.id} pillar={pillar} onAskChatbot={onAskChatbot} />
          ))}
        </div>
      </div>
    </section>
  );
}
