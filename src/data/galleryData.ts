export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  imageUrl: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Rombongan Keluarga PT Maju Jaya',
    location: 'Pulau Padar, Labuan Bajo',
    imageUrl: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-2',
    title: 'Trip Sunrise Gunung Bromo',
    location: 'Probolinggo, Jawa Timur',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-3',
    title: 'Snorkeling & Island Hopping',
    location: 'Raja Ampat, Papua Barat',
    imageUrl: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&auto=format&fit=crop&q=80',
  },
  {
    id: 'gal-4',
    title: 'Outing Perusahaan & Gathering',
    location: 'Ubud, Bali',
    imageUrl: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&auto=format&fit=crop&q=80',
  },
];
