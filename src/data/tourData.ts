export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: string;
  category: 'Open Trip' | 'Private Trip' | 'Honeymoon';
  rating: number;
  imageUrl: string;
  highlights: string[];
  itinerary: {
    day: string;
    activity: string;
  }[];
}


export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'nusa-penida',
    title: 'Eksplorasi Eksotis Nusa Penida & Uluwatu',
    destination: 'Bali',
    duration: '3 Hari 2 Malam',
    price: 'Rp 2.450.000',
    category: 'Open Trip',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&auto=format&fit=crop&q=80',
    highlights: ['Kelingking Beach', 'Angel Billabong', 'Tari Kecak Uluwatu', 'Hotel Bintang 3'],
    itinerary: [
      { day: 'Hari 1', activity: 'Penjemputan Bandara Ngurah Rai, Check-in hotel di Kuta, dan makan malam seafood di Pantai Jimbaran.' },
      { day: 'Hari 2', activity: 'Menyeberang fast boat ke Nusa Penida: Kelingking Beach, Broken Beach, Angel Billabong, dan Crystal Bay.' },
      { day: 'Hari 3', activity: 'Wisata Pura Uluwatu, belanja oleh-oleh khas Bali, dan pengantaran kembali ke bandara.' },
    ],
  },
  {
    id: 'bromo-ijen',
    title: 'Golden Sunrise Bromo & Blue Fire Kawah Ijen',
    destination: 'Jawa Timur',
    duration: '3 Hari 2 Malam',
    price: 'Rp 1.850.000',
    category: 'Open Trip',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=80',
    highlights: ['Jeep 4x4 Penanjakan', 'Pasir Berbisik', 'Blue Fire Ijen', 'Dokumentasi Drone'],
    itinerary: [
      { day: 'Hari 1', activity: 'Penjemputan di Stasiun/Bandara Malang, perjalanan menuju kawasan Bromo, dan istirahat di penginapan.' },
      { day: 'Hari 2', activity: 'Hunting Sunrise di Bukit Penanjakan dengan Jeep 4x4, Kawah Bromo, Savana Teletubbies, lanjut menuju Banyuwangi.' },
      { day: 'Hari 3', activity: 'Trekking dini hari Kawah Ijen menyaksikan fenomena Blue Fire, lalu kembali ke titik penjemputan.' },
    ],
  },
  {
    id: 'labuan-bajo',
    title: 'Sailing Komodo & Padar Island Phinisi',
    destination: 'Nusa Tenggara Timur',
    duration: '4 Hari 3 Malam',
    price: 'Rp 4.750.000',
    category: 'Private Trip',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=80',
    highlights: ['Kapal Phinisi AC', 'Pulau Padar', 'Pink Beach', 'Snorkeling Manta Point'],
    itinerary: [
      { day: 'Hari 1', activity: 'Tiba di Labuan Bajo, boarding kapal Phinisi, trekking Pulau Kelor, dan sunset di Pulau Kalong.' },
      { day: 'Hari 2', activity: 'Sunrise di puncak Pulau Padar, bersantai di Pink Beach, dan melihat komodo di Pulau Rinca.' },
      { day: 'Hari 3', activity: 'Snorkeling bersama pari manta di Manta Point, Taka Makassar, dan menginap di hotel Labuan Bajo.' },
      { day: 'Hari 4', activity: 'Kunjungan Goa Batu Cermin, belanja suvenir, dan pengantaran ke Bandara Komodo.' },
    ],
  },
];
