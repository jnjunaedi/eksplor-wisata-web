import { useState } from 'react';
import { MapPin, Clock, Star, CalendarDays, CheckCircle2, X, Send, Compass } from 'lucide-react';
import { TOUR_PACKAGES, type TourPackage } from '../data/tourData';
import { TRAVEL_INFO } from '../data/travelData';

interface PackagesSectionProps {
  searchKeyword?: string;
  selectedCategory?: string;
  onResetFilter?: () => void;
}

export default function Packages({ searchKeyword = '', selectedCategory = 'Semua', onResetFilter }: PackagesSectionProps) {
  const [activePackage, setActivePackage] = useState<TourPackage | null>(null);
  const [paxCount, setPaxCount] = useState(2);
  const [departureDate, setDepartureDate] = useState('');

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    const matchCategory = selectedCategory === 'Semua' || pkg.category === selectedCategory;
    const kw = searchKeyword.trim().toLowerCase();
    const matchKeyword = kw === '' || pkg.title.toLowerCase().includes(kw) || pkg.destination.toLowerCase().includes(kw);
    return matchCategory && matchKeyword;
  });

  const handleBookWhatsApp = (pkg: TourPackage) => {
    const formattedDate = departureDate
      ? new Date(`${departureDate}T00:00:00`).toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : '';

    const message = [
      `Halo Admin *${TRAVEL_INFO.name}*, saya tertarik memesan paket wisata:`,
      ``,
      `• *Paket Tur:* ${pkg.title}`,
      `• *Destinasi:* ${pkg.destination} (${pkg.duration})`,
      `• *Jenis Paket:* ${pkg.category}`,
      `• *Jumlah Peserta:* ${Math.max(1, paxCount)} Orang`,
      formattedDate ? `• *Rencana Berangkat:* ${formattedDate}` : '',
      ``,
      `Mohon info ketersediaan slot dan rincian biayanya. Terima kasih!`,
    ]
      .filter(Boolean)
      .join('\n');

    const cleanPhone = String(TRAVEL_INFO.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="paket-tur" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-4 mb-12 ">
          <div className="space-y-2.5 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              Paket Wisata Populer
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Pilihan Paket Tur Nusantara Terbaik</h2>
            <p className="text-slate-600 text-sm sm:text-base">Klik pada paket untuk melihat rincian jadwal perjalanan (itinerary) lengkap dari hari pertama hingga kepulangan.</p>
          </div>

          {(searchKeyword || selectedCategory !== 'Semua') && onResetFilter && (
            <button type="button" onClick={onResetFilter} className="self-start sm:self-auto text-xs font-semibold text-sky-700 bg-sky-100 hover:bg-sky-200 px-3.5 py-2 rounded-xl transition cursor-pointer">
              Reset Filter ({filteredPackages.length} ditemukan)
            </button>
          )}
        </div>

        {filteredPackages.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="font-bold text-slate-800 text-lg">Paket wisata yang dicari belum tersedia</p>
            <p className="text-sm text-slate-500">Coba kata kunci destinasi lain atau hubungi tim kami untuk request paket custom.</p>
            {onResetFilter && (
              <button type="button" onClick={onResetFilter} className="inline-flex items-center gap-2 bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-xl cursor-pointer">
                Tampilkan Semua Paket
              </button>
            )}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-7">
            {filteredPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div>
                  <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                    <img src={pkg.imageUrl} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-full">{pkg.category}</span>
                    <span className="absolute top-3 right-3 bg-white/95 text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {pkg.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1 text-sky-700 font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {pkg.destination}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {pkg.duration}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-sky-600 transition">{pkg.title}</h3>

                    <div className="flex flex-wrap gap-1.5">
                      {pkg.highlights.map((item) => (
                        <span key={item} className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-400 font-medium">Mulai dari / pax</p>
                    <p className="text-lg font-extrabold text-sky-700">{pkg.price}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivePackage(pkg)}
                    className="inline-flex items-center gap-1.5 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Rincian Itinerary
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {activePackage && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                  {activePackage.destination} • {activePackage.duration}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">{activePackage.title}</h3>
              </div>
              <button type="button" onClick={() => setActivePackage(null)} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer" aria-label="Tutup modal">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Rincian Rencana Perjalanan (Itinerary)</h4>
                <div className="space-y-4 border-l-2 border-sky-200 ml-2 pl-5">
                  {activePackage.itinerary.map((step, index) => (
                    <div key={index} className="relative">
                      <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-sky-600 ring-4 ring-sky-100" />
                      <p className="text-xs font-bold text-sky-700 uppercase">{step.day}</p>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed">{step.activity}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">Sudah Termasuk dalam Paket:</h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                  {['Transportasi AC selama tur', 'Akomodasi Hotel / Kapal sesuai program', 'Tiket masuk objek wisata utama', 'Tour Leader & Dokumentasi foto'].map((inc, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Jumlah Peserta (Pax)</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={paxCount}
                      onChange={(e) => setPaxCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">Rencana Tanggal Berangkat</label>
                    <input
                      type="date"
                      min={today}
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Harga Paket</p>
                    <p className="text-xl font-extrabold text-sky-700">{activePackage.price}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleBookWhatsApp(activePackage)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-md transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Pesan Paket Ini via WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
