import { MessageSquare } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TARIFF_TIERS } from '../data/campaignData';

interface EnergyCalculatorProps {
  onConsultChatbot: (prompt: string) => void;
}

export function EnergyCalculator({ onConsultChatbot }: EnergyCalculatorProps) {
  const [tierId, setTierId] = useState<string>('1300');
  const [ledReplaced, setLedReplaced] = useState<number>(8);
  const [acHoursReduced, setAcHoursReduced] = useState<number>(2);
  const [unplugStandby, setUnplugStandby] = useState<boolean>(true);

  const selectedTier = TARIFF_TIERS.find((t) => t.id === tierId) ?? TARIFF_TIERS[1];

  const results = useMemo(() => {
    // 1 LED replaces ~40W incandescent/CFL -> saves ~32W for 6 hours/day * 30 days = 5.76 kWh/month per lamp
    const ledKwhMonth = ledReplaced * 5.76;
    // 1 hour less AC (~0.8 kW effective average load) * 30 days = 24 kWh/month per hour reduced
    const acKwhMonth = acHoursReduced * 24;
    // Unplugging household standby loads saves ~22 kWh/month on average
    const standbyKwhMonth = unplugStandby ? 22 : 0;

    const totalKwhMonth = Math.round(ledKwhMonth + acKwhMonth + standbyKwhMonth);
    const totalKwhYear = totalKwhMonth * 12;
    const rupiahMonth = Math.round(totalKwhMonth * selectedTier.ratePerKwh);
    const rupiahYear = rupiahMonth * 12;
    // Indonesian electricity grid average emission factor ~0.8 kg CO2 / kWh
    const co2KgYear = Math.round(totalKwhYear * 0.8);
    // 1 mature tropical tree absorbs ~21 kg CO2 / year
    const treesEquivalent = Math.max(0, Math.round(co2KgYear / 21));

    return {
      totalKwhMonth,
      totalKwhYear,
      rupiahMonth,
      rupiahYear,
      co2KgYear,
      treesEquivalent,
    };
  }, [ledReplaced, acHoursReduced, unplugStandby, selectedTier.ratePerKwh]);

  const handleConsultClick = () => {
    const standbyText = unplugStandby
      ? 'rutin mencabut perangkat standby malam hari'
      : 'belum mencabut perangkat standby';
    const prompt = `Saya menggunakan daya PLN ${selectedTier.label}. Saya berencana mengganti ${ledReplaced} lampu ke LED, mengurangi pemakaian AC ${acHoursReduced} jam per hari, dan ${standbyText} (estimasi hemat ${results.totalKwhMonth} kWh/bulan atau Rp ${results.rupiahMonth.toLocaleString('id-ID')}/bulan). Apa saran tambahan paling efektif untuk rumah saya?`;
    onConsultChatbot(prompt);
  };

  return (
    <section id="kalkulator" className="py-16 sm:py-24 border-t border-[#DCE2D8] bg-[#EEF2EC]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#46594E]">
            Kalkulator Penghematan · Simulasi Tarif Listrik PLN
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14221B]">
            Ukur penghematan tagihan dan emisi dari kebiasaan rumah Anda.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#DCE2D8] rounded-2xl p-6 sm:p-8 space-y-7">
            <div>
              <span className="block text-sm font-semibold text-[#14221B] mb-3">
                1. Pilih Golongan Daya PLN
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1 bg-[#EEF2EC] rounded-xl">
                {TARIFF_TIERS.map((tier) => {
                  const active = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`py-2.5 px-3 rounded-lg text-sm font-mono tabular-nums font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#14221B] shadow-xs'
                          : 'text-[#46594E] hover:text-[#14221B]'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#54665B]">
                Acuan tarif {selectedTier.desc}:{' '}
                <span className="font-mono tabular-nums font-medium text-[#14221B]">
                  Rp {selectedTier.ratePerKwh.toLocaleString('id-ID')}/kWh
                </span>
              </p>
            </div>

            <div className="pt-5 border-t border-[#E7ECE4]">
              <div className="flex items-center justify-between gap-4 mb-2">
                <label htmlFor="led-slider" className="text-sm font-semibold text-[#14221B]">
                  2. Lampu lama diganti ke LED
                </label>
                <span className="font-mono tabular-nums text-sm font-semibold text-[#166534]">
                  {ledReplaced} lampu
                </span>
              </div>
              <input
                id="led-slider"
                type="range"
                min={0}
                max={20}
                step={1}
                value={ledReplaced}
                onChange={(e) => setLedReplaced(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-[#DCE2D8] cursor-pointer energy-slider"
              />
              <div className="mt-1.5 flex justify-between text-xs font-mono tabular-nums text-[#5A6B60]">
                <span>0</span>
                <span>10 lampu</span>
                <span>20 lampu</span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E7ECE4]">
              <div className="flex items-center justify-between gap-4 mb-2">
                <label htmlFor="ac-slider" className="text-sm font-semibold text-[#14221B]">
                  3. Pengurangan nyala AC / penyesuaian suhu 25°C
                </label>
                <span className="font-mono tabular-nums text-sm font-semibold text-[#166534]">
                  {acHoursReduced} jam / hari
                </span>
              </div>
              <input
                id="ac-slider"
                type="range"
                min={0}
                max={8}
                step={1}
                value={acHoursReduced}
                onChange={(e) => setAcHoursReduced(Number(e.target.value))}
                className="w-full h-2 rounded-lg bg-[#DCE2D8] cursor-pointer energy-slider"
              />
              <div className="mt-1.5 flex justify-between text-xs font-mono tabular-nums text-[#5A6B60]">
                <span>0 jam</span>
                <span>4 jam</span>
                <span>8 jam</span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E7ECE4] flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#14221B]">
                  4. Putus daya siaga (cabut TV, charger, dispenser malam hari)
                </p>
                <p className="text-xs text-[#54665B] mt-0.5">
                  Menghindari konsumsi listrik tersembunyi sekitar 22 kWh per bulan.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={unplugStandby}
                aria-label="Aktifkan pemutusan daya siaga malam hari"
                onClick={() => setUnplugStandby((prev) => !prev)}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534] ${
                  unplugStandby ? 'bg-[#166534]' : 'bg-[#C4CEC0]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white transition-transform duration-150 ${
                    unplugStandby ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#14221B] text-[#F2F6F0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#A3B6A9]">Estimasi Dampak Rumah Tangga Anda</p>

              <div className="mt-5 pb-6 border-b border-white/12">
                <p className="text-sm text-[#C4D3C8]">Potensi hemat tagihan per tahun</p>
                <p className="mt-1 font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                  Rp {results.rupiahYear.toLocaleString('id-ID')}
                </p>
                <p className="mt-1.5 text-xs font-mono tabular-nums text-[#9DD4AE]">
                  ≈ Rp {results.rupiahMonth.toLocaleString('id-ID')} / bulan
                </p>
              </div>

              <div className="py-6 grid grid-cols-2 gap-6 border-b border-white/12">
                <div>
                  <p className="text-xs text-[#A3B6A9]">Listrik Terhemat</p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
                    {results.totalKwhMonth} kWh
                  </p>
                  <p className="text-xs font-mono tabular-nums text-[#C4D3C8]">
                    {results.totalKwhYear.toLocaleString('id-ID')} kWh / tahun
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#A3B6A9]">Emisi Dicegah</p>
                  <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
                    {results.co2KgYear.toLocaleString('id-ID')} kg
                  </p>
                  <p className="text-xs text-[#C4D3C8]">CO₂ per tahun</p>
                </div>
              </div>

              <div className="pt-5">
                <p className="text-sm text-[#DCE6DF] leading-relaxed">
                  Setara dengan kapasitas serapan karbon{' '}
                  <strong className="font-mono tabular-nums text-white font-semibold">
                    {results.treesEquivalent} pohon dewasa
                  </strong>{' '}
                  selama satu tahun penuh.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleConsultClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14221B] bg-[#A7E3B8] hover:bg-[#8ED8A3] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A7E3B8]"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tanyakan Rekomendasi ke Chatbot</span>
              </button>
              <p className="mt-2.5 text-[11px] text-[#95A89B] text-center">
                Hasil simulasi otomatis dikirim ke Asisten Energi Bijak untuk saran lanjutan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
