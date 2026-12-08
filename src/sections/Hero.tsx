import { useEffect, useState } from 'react';
import { Search, MapPin, ShieldCheck, Users } from 'lucide-react';

interface HeroSectionProps {
  onSearch?: (keyword: string, category: string) => void;
}

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511497584788-876760111969?w=1200&auto=format&fit=crop&q=80',
];

export default function Hero({ onSearch }: HeroSectionProps) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('Semua');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(keyword, category);
    }

    const section = document.getElementById('paket-tur');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-slate-900 text-white overflow-hidden xl:h-screen pt-20 xl:pt-24">
      {/* Background Images */}
      {HERO_IMAGES.map((image, index) => (
        <div key={image} className={`absolute inset-0 bg-cover bg-center transition-opacity duration-[1500ms] ease-in-out ${activeImage === index ? 'opacity-100' : 'opacity-0'}`} style={{ backgroundImage: `url('${image}')` }} />
      ))}

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Hero Content */}
      <div className="relative max-w-6xl text-center mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="space-y-5">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
            Jelajahi Keindahan <span className="text-sky-400">Nusantara</span> Tanpa Ribet Urus Itinerary
          </h1>

          <p className="text-sm md:text-base text-slate-200 sm:text-lg leading-relaxed">
            Mulai dari Open Trip hemat hingga Private Trip eksklusif bersama keluarga dan kantor. Semua akomodasi, transportasi, dan pemandu lokal sudah kami siapkan.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="mt-8 sm:mt-10 bg-white text-slate-900 p-3 sm:p-4 rounded-2xl lg:rounded-full shadow-xl grid sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5 flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <MapPin className="w-5 h-5 text-sky-600 shrink-0" />

            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Mau liburan ke mana? (Bali, Bromo...)"
              className="w-full bg-transparent text-sm focus:outline-none text-slate-800 placeholder:text-slate-400"
            />
          </div>

          <div className="sm:col-span-4 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent text-sm text-slate-800 focus:outline-none">
              <option value="Semua">Semua Jenis Paket</option>
              <option value="Open Trip">Open Trip (Gabungan)</option>
              <option value="Private Trip">Private Trip (Keluarga/Grup)</option>
              <option value="Honeymoon">Paket Honeymoon</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm py-3 px-5 rounded-xl transition cursor-pointer shadow-sm">
              <Search className="w-4 h-4" />
              Cari Paket Tur
            </button>
          </div>
        </form>

        <div className="mt-10 pt-8 flex flex-wrap justify-center items-center gap-10 text-sm">
          <div className="flex items-center gap-3">
            <Users className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-base">12.000+ Traveler</p>
              <p className="text-slate-300 text-xs">Telah berangkat bersama kami</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-base">100% Berizin Resmi</p>
              <p className="text-slate-300 text-xs">Asuransi perjalanan terjamin</p>
            </div>
          </div>

          <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
            <MapPin className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <p className="font-bold text-white text-base">35+ Destinasi</p>
              <p className="text-slate-300 text-xs">Sabang sampai Merauke</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-2 mt-20">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Tampilkan gambar ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 px-2 py-1.5 ${activeImage === index ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
