import { useState } from 'react';
import { Camera, MapPin, BookOpen, Clock, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/galleryData';
import { BLOG_POSTS, type BlogPost } from '../data/blogData';

export default function GalleryAndBlog() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <>
      <section id="galeri" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              Galeri Dokumentasi
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Momen Seru Bersama Traveler Kami</h2>
            <p className="text-slate-600 text-sm sm:text-base">Dokumentasi nyata keberangkatan rombongan keluarga, pasangan, hingga corporate gathering di berbagai destinasi Nusantara.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_ITEMS.map((item) => (
              <button key={item.id} type="button" onClick={() => setSelectedPhoto(item)} className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 text-left shadow-xs hover:shadow-xl transition-all cursor-pointer">
                <img src={item.imageUrl} alt={item.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </p>
                  <h3 className="font-bold text-sm leading-snug">{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
              <BookOpen className="w-3.5 h-3.5" />
              Jurnal & Tips Wisata
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Panduan Liburan & Inspirasi Destinasi</h2>
            <p className="text-slate-600 text-sm sm:text-base">Baca tips persiapan, rekomendasi musim terbaik, dan panduan hemat sebelum memulai perjalanan Anda.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-sky-400 hover:shadow-lg transition group">
                <div>
                  <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                    <img src={post.imageUrl} alt={post.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md">{post.category}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-sky-600 transition">{post.title}</h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button type="button" onClick={() => setSelectedPost(post)} className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 hover:text-sky-700 cursor-pointer">
                    Baca Selengkapnya
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div onClick={() => setSelectedPhoto(null)} className="fixed inset-0 z-50  bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div className="relative aspect-[16/10] bg-slate-900">
              <img src={selectedPhoto.imageUrl} alt={selectedPhoto.title} className="w-full h-full object-cover" />
              <button type="button" onClick={() => setSelectedPhoto(null)} className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/70 text-white hover:bg-slate-900 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">{selectedPhoto.title}</h3>
                <p className="text-xs text-sky-600 font-medium mt-0.5">{selectedPhoto.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedPost && (
        <div onClick={() => setSelectedPost(null)} className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1 rounded-full">
                {selectedPost.category} • {selectedPost.readTime}
              </span>
              <button type="button" onClick={() => setSelectedPost(null)} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">{selectedPost.title}</h3>

            <img src={selectedPost.imageUrl} alt={selectedPost.title} className="w-full aspect-video object-cover rounded-2xl" />

            <p className="text-sm text-slate-600 leading-relaxed">
              {selectedPost.excerpt} Merencanakan perjalanan wisata ke destinasi alam Indonesia membutuhkan persiapan matang mulai dari pemilihan musim keberangkatan, perlengkapan pribadi yang sesuai kondisi cuaca, hingga memastikan agen
              perjalanan memiliki izin operasional resmi.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tim pemandu lokal kami selalu siap membantu menyusun jadwal perjalanan yang fleksibel baik untuk rombongan keluarga, pasangan bulan madu, maupun kegiatan outing perusahaan Anda.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
