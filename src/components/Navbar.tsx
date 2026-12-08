import { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { TRAVEL_INFO } from '../data/travelData';
import logo from '../assets/logo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 700) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Paket Tur', href: '#paket-tur' },
    { label: 'Galeri Trip', href: '#galeri' },
    { label: 'Blog Wisata', href: '#blog' },
    { label: 'Tentang Kami', href: '#tentang' },
  ];

  const waConsultationUrl = `https://wa.me{TRAVEL_INFO.whatsappNumber}?text=${encodeURIComponent(`Halo ${TRAVEL_INFO.name}, saya ingin konsultasi rencana liburan / paket wisata.`)}`;

  return (
    <header
      className={`fixed left-0 right-0 xl:left-52 xl:right-52 top-0 z-50 lg:rounded-full backdrop-blur-sm border-b lg:mt-5 transition-colors duration-300 bg-white border-slate-200 ${
        isScrolled ? 'lg:bg-slate-900 lg:border-slate-800' : 'lg:bg-white lg:border-slate-200'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between ">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm group-hover:bg-sky-700 transition ">
            <img src={logo} alt="logo" className="h-full rounded-lg" />
          </div>
          <div>
            <span className={`font-bold text-base sm:text-lg tracking-tight block leading-none transition-colors duration-300 text-slate-900 ${isScrolled ? 'lg:text-white' : 'lg:text-slate-900'}`}>{TRAVEL_INFO.name}</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 ">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`text-sm font-medium transition-colors duration-300 ${isScrolled ? 'text-slate-300 hover:text-sky-400' : 'text-slate-600 hover:text-sky-600'}`}>
              {link.label}
            </a>
          ))}
          <a href={waConsultationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition shadow-sm">
            <PhoneCall className="w-4 h-4" /> Konsultasi Trip
          </a>
        </nav>

        <button type="button" onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100" aria-label="Toggle Menu">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-2 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700">
              {link.label}
            </a>
          ))}
          <a href={waConsultationUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-sky-600 text-white text-sm font-semibold py-2.5 rounded-xl mt-2">
            <PhoneCall className="w-4 h-4" /> Konsultasi via WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
