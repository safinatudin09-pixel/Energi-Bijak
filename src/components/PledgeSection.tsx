import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PLEDGE_COMMITMENTS } from '../data/campaignData';

interface PledgeSectionProps {
  pledgeCount: number;
  onPledgeSubmitted: () => void;
}

interface SubmittedPledge {
  name: string;
  city: string;
  category: string;
  commitments: string[];
  certificateNumber: string;
}

const CATEGORIES = ['Rumah Tangga', 'Kantor / Perusahaan', 'Sekolah / Kampus', 'Komunitas Warga'];

export function PledgeSection({ pledgeCount, onPledgeSubmitted }: PledgeSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [selectedCommitments, setSelectedCommitments] = useState<string[]>([
    PLEDGE_COMMITMENTS[0],
    PLEDGE_COMMITMENTS[2],
  ]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedPledge | null>(null);

  const toggleCommitment = (item: string) => {
    setSelectedCommitments((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (trimmedName.length < 2) {
      setErrorMsg('Mohon masukkan nama lengkap minimal 2 karakter.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Format alamat email belum valid. Contoh: nama@domain.id.');
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMsg('Mohon tuliskan kota atau kabupaten domisili Anda.');
      return;
    }
    if (selectedCommitments.length === 0) {
      setErrorMsg('Pilih minimal satu komitmen aksi hemat energi.');
      return;
    }

    const nextNumber = pledgeCount + 1;
    onPledgeSubmitted();
    setSubmitted({
      name: trimmedName,
      city: trimmedCity,
      category,
      commitments: selectedCommitments,
      certificateNumber: `EB-2026-${String(nextNumber).padStart(5, '0')}`,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setCity('');
    setErrorMsg(null);
  };

  return (
    <section id="ikrar" className="py-16 sm:py-24 border-t border-[#DCE2D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#46594E]">
              Ikrar Publik · Gerakan Hemat Energi
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#14221B]">
              Nyatakan komitmen hemat energi mulai hari ini.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3F4E45]">
              Bergabung dengan{' '}
              <strong className="font-mono tabular-nums text-[#14221B] font-semibold">
                {pledgeCount.toLocaleString('id-ID')}
              </strong>{' '}
              peserta lain di seluruh Indonesia. Setiap ikrar membantu memetakan komitmen efisiensi
              energi tingkat komunitas dan mendapatkan ringkasan aksi pribadi.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DCE2D8] space-y-4">
              <p className="text-sm font-semibold text-[#14221B]">Yang Anda dapatkan setelah berikrar:</p>
              <ul className="space-y-2.5 text-sm text-[#3F4E45]">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0"
                  />
                  <span>Kartu Ikrar Energi Bijak bernomor registrasi resmi 2026.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0"
                  />
                  <span>Daftar cek harian penghematan listrik sesuai pilihan komitmen Anda.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0"
                  />
                  <span>Akses konsultasi gratis dengan Asisten Chatbot Energi Bijak kapan saja.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DCE2D8] rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#166534] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-mono tabular-nums text-[#166534] font-medium">
                      Tercatat · Nomor Ikrar {submitted.certificateNumber}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#14221B]">
                      Terima kasih, {submitted.name}.
                    </h3>
                    <p className="mt-1 text-sm text-[#3F4E45]">
                      Ikrar Energi Bijak Anda dari {submitted.city} ({submitted.category}) telah
                      terdaftar dalam gerakan &ldquo;Hemat Energi, Selamatkan Bumi&rdquo;.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E7ECE4] space-y-2.5">
                  <p className="text-xs font-semibold text-[#46594E]">
                    Komitmen aksi yang Anda pilih:
                  </p>
                  <ul className="space-y-2">
                    {submitted.commitments.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#14221B] flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E7ECE4] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#54665B]">
                    Total peserta terdaftar saat ini:{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#14221B]">
                      {pledgeCount.toLocaleString('id-ID')}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 text-sm font-semibold text-[#14221B] border border-[#CBD4C6] hover:bg-[#F1F4EE] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Daftarkan Anggota Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pledge-name"
                      className="block text-sm font-semibold text-[#14221B] mb-1.5"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="pledge-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-[#14221B] bg-[#F9FAF8] border border-[#CFD7CA] rounded-lg focus:outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pledge-email"
                      className="block text-sm font-semibold text-[#14221B] mb-1.5"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="pledge-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="budi@contoh.id"
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-[#14221B] bg-[#F9FAF8] border border-[#CFD7CA] rounded-lg focus:outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pledge-city"
                      className="block text-sm font-semibold text-[#14221B] mb-1.5"
                    >
                      Kota / Kabupaten
                    </label>
                    <input
                      id="pledge-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Contoh: Bandung"
                      required
                      className="w-full px-3.5 py-2.5 text-sm text-[#14221B] bg-[#F9FAF8] border border-[#CFD7CA] rounded-lg focus:outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="pledge-category"
                      className="block text-sm font-semibold text-[#14221B] mb-1.5"
                    >
                      Lingkup Aksi
                    </label>
                    <select
                      id="pledge-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#14221B] bg-[#F9FAF8] border border-[#CFD7CA] rounded-lg focus:outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/20"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <fieldset className="pt-2">
                  <legend className="text-sm font-semibold text-[#14221B] mb-2.5">
                    Pilih Komitmen Harian Anda
                  </legend>
                  <div className="space-y-2.5">
                    {PLEDGE_COMMITMENTS.map((item) => {
                      const checked = selectedCommitments.includes(item);
                      return (
                        <label
                          key={item}
                          className="flex items-start gap-3 p-3 rounded-lg border border-[#E2E8DF] hover:border-[#B9C7B4] bg-[#F9FAF8] cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCommitment(item)}
                            className="mt-0.5 h-4 w-4 rounded border-[#9AA99F] accent-[#166534] cursor-pointer"
                          />
                          <span className="text-sm text-[#27382F] leading-snug">{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532D] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
                  >
                    Kirim Ikrar Energi Bijak
                  </button>
                  <span className="text-xs text-[#54665B]">
                    Data hanya digunakan untuk pencatatan ikrar kampanye.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
