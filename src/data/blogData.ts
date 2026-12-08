export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
}
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Waktu Terbaik Berkunjung ke Labuan Bajo Agar Cuaca Cerah',
    category: 'Tips Perjalanan',
    readTime: '4 Menit Baca',
    excerpt: 'Ketahui bulan-bulan terbaik untuk berlayar dengan kapal Phinisi dan mendapatkan pemandangan savana hijau maupun keemasan.',
    imageUrl: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 'blog-2',
    title: 'Daftar Perlengkapan Wajib Saat Open Trip Gunung Bromo',
    category: 'Panduan Packing',
    readTime: '3 Menit Baca',
    excerpt: 'Suhu di Penanjakan bisa mencapai 5 derajat Celcius. Simak daftar jaket, sarung tangan, dan sepatu yang nyaman dibawa.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 'blog-3',
    title: 'Perbedaan Open Trip vs Private Trip: Mana yang Lebih Hemat?',
    category: 'Edukasi Wisata',
    readTime: '5 Menit Baca',
    excerpt: 'Bingung memilih gabung rombongan atau sewa kapal sendiri? Bandingkan fleksibilitas jadwal dan rincian biayanya di sini.',
    imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&auto=format&fit=crop&q=80',
  },
];
