import { ShieldCheck, Award, Headphones, Wallet, Star, MapPin, Mail, Phone, Send } from 'lucide-react';
import { TRAVEL_INFO } from '../data/travelData';
import logo from '../assets/logo.png';

const COMPANY_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Legalitas & Izin Resmi',
    description: `Terdaftar resmi (${TRAVEL_INFO.licenseNumber}) dan dilengkapi perlindungan asuransi perjalanan untuk setiap peserta.`,
  },
  {
    icon: Wallet,
    title: 'Harga Jujur Tanpa Biaya Tersembunyi',
    description: 'Rincian fasilitas yang termasuk dan tidak termasuk disampaikan secara transparan sejak awal pemesanan.',
  },
  {
    icon: Headphones,
    title: 'Pemandu Lokal Berpengalaman',
    description: 'Didampingi Tour Leader ramah yang menguasai medan wisata, spot foto terbaik, dan kuliner lokal.',
  },
  {
    icon: Award,
    title: 'Custom Itinerary Fleksibel',
    description: 'Bebas atur jadwal dan pilihan hotel sesuai anggaran untuk rombongan keluarga, sekolah, maupun perusahaan.',
  },
];

const TRAVELER_REVIEWS = [
  {
    name: 'Andika Pratama',
    trip: 'Sailing Komodo 4H3M',
    comment: 'Kapal Phinisinya bersih, kru ramah banget, dan spot fotonya diarahkan dengan sabar. Benar-benar liburan tanpa pusing mikirin jadwal.',
  },
  {
    name: 'Melisa Putri',
    trip: 'Open Trip Bromo – Ijen',
    comment: 'Meski berangkat sendiri (solo traveler), langsung akrab sama peserta lain karena tour leadernya seru. Sunrise Penanjakannya luar biasa!',
  },
  {
    name: 'Hendra Wijaya (HRD PT Sinar)',
    trip: 'Corporate Gathering Bali',
    comment: 'Mengurus 45 karyawan kantor berjalan sangat rapi dari penjemputan bandara, hotel, sampai acara gala dinner. Sangat direkomendasikan.',
  },
];

export default function AboutAndFooter() {
  const customTripWaUrl = `https://wa.me{TRAVEL_INFO.whatsappNumber}?text=${encodeURIComponent(`Halo ${TRAVEL_INFO.name}, saya ingin konsultasi pembuatan paket Private / Corporate Trip.`)}`;

  return (
    <>
      <section id="tentang" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">Tentang Perusahaan</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">Mengapa Memilih {TRAVEL_INFO.name}?</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Berdiri sejak tahun 2018, <strong>{TRAVEL_INFO.name}</strong> berkomitmen menghadirkan pengalaman wisata domestik yang aman, terorganisir, dan berkesan. Kami percaya setiap perjalanan pulang harus membawa cerita terbaik.
              </p>

              <div className="bg-sky-50 border border-sky-200/80 rounded-2xl p-4 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-800">Izin Operasional Biro Perjalanan</p>
                <p className="text-sm font-semibold text-slate-800">{TRAVEL_INFO.licenseNumber}</p>
              </div>

              <div className="pt-2">
                <a href={customTripWaUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm transition">
                  <Send className="w-4 h-4" />
                  Konsultasi Custom / Corporate Trip
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {COMPANY_VALUES.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <div key={idx} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 space-y-3 hover:bg-white hover:border-sky-300 hover:shadow-md transition">
                    <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{val.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-sky-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 bg-sky-900 px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Ulasan Traveler
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Cerita Seru dari Peserta Perjalanan Kami</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TRAVELER_REVIEWS.map((rev, idx) => (
              <div key={idx} className="bg-sky-900/60 border border-sky-800 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-sky-100 leading-relaxed">"{rev.comment}"</p>
                </div>

                <div className="pt-4 border-t border-sky-800/80">
                  <p className="font-bold text-white text-sm">{rev.name}</p>
                  <p className="text-xs text-sky-300 font-medium">{rev.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 pt-14 pb-10 border-t border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5 text-white font-bold text-lg">
                <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm group-hover:bg-sky-700 transition ">
                  <img src={logo} alt="logo" className="h-full rounded-lg" />
                </div>
                <span>{TRAVEL_INFO.name}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{TRAVEL_INFO.tagline}. Melayani Open Trip, Private Trip Keluarga, Honeymoon, hingga Corporate Outing ke seluruh destinasi unggulan Indonesia.</p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="font-bold text-white uppercase tracking-wider text-xs">Navigasi Cepat</p>
              <ul className="space-y-2">
                <li>
                  <a href="#paket-tur" className="hover:text-sky-400 transition">
                    Paket Wisata
                  </a>
                </li>
                <li>
                  <a href="#galeri" className="hover:text-sky-400 transition">
                    Galeri Dokumentasi
                  </a>
                </li>
                <li>
                  <a href="#blog" className="hover:text-sky-400 transition">
                    Blog & Tips Wisata
                  </a>
                </li>
                <li>
                  <a href="#tentang" className="hover:text-sky-400 transition">
                    Tentang Perusahaan
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="font-bold text-white uppercase tracking-wider text-xs">Kantor Operasional</p>
              <div className="space-y-2.5">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span>{TRAVEL_INFO.officeAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>+62 812-3456-7890</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{TRAVEL_INFO.email}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {TRAVEL_INFO.name}. Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
