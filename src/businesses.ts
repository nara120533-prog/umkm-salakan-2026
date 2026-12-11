export const categories = [
  { id: 'kuliner', name: 'Kuliner', description: 'Cita rasa khas dan olahan rumahan', icon: 'food', tint: 'bg-[#faedcf]' },
  { id: 'jasa', name: 'Jasa', description: 'Keahlian dan layanan warga setempat', icon: 'case', tint: 'bg-[#e8eef8]' },
  { id: 'agribisnis', name: 'Agribisnis dan Peternakan', description: 'Hasil kebun dan ternak warga', icon: 'leaf', tint: 'bg-[#e7eee1]' },
] as const

export type Category = typeof categories[number]

export const contactLinks: { whatsapp: string | null; mapsUrl: string | null } = {
  whatsapp: null,
  mapsUrl: null,
}

export type Business = {
  id: string
  name: string
  category: Category['id']
  image: string
  description: string
  profile: string
  address: string | null
  coordinates: string | null
  whatsapp: string | null
  mapsUrl?: string | null
}

// Data contoh. Isi alamat, koordinat ("lintang,bujur"), dan WhatsApp
// (format internasional, angka saja) setelah dikonfirmasi oleh pemilik usaha.
function business(id: string, name: string, category: Business['category'], image: string, description: string, profile = '', contact?: Partial<Pick<Business, 'address' | 'coordinates' | 'whatsapp' | 'mapsUrl'>>): Business {
  return { id, name, category, image: `/images/${image}.webp`, description, profile, address: null, coordinates: null, whatsapp: null, ...contact }
}

export function whatsappLink(number: string | null): string | null {
  const normalized = number?.trim().replace(/[\s()-]/g, '').replace(/^\+/, '').replace(/^08/, '628')
  return normalized && /^[1-9]\d{6,14}$/.test(normalized) ? `https://wa.me/${normalized}` : null
}

export const businesses = [
  business('Mangut-Mbah-Pono', 'Mangut Mbah Pono', 'kuliner', 'a-0', 'menyajikan mangut (ikan berkuah pedas gurih) bersama lauk rumahan, baceman, sayuran, dan sambal dalam suasana santai dekat Lapangan Potorono.','',{ whatsapp: null, mapsUrl: 'https://maps.app.goo.gl/PZqxUwH9bryUG92c7' }),
  business('Wans-Cake-&-Bakery', 'Wans Cake & Bakery', 'kuliner', 'a-1', 'Menyediakan kue ulang tahun, cake hantaran, cupcake, black forest, chiffon cake, dan kue bolu.','', { whatsapp: '089637833670',mapsUrl: 'https://maps.app.goo.gl/CVwzCtYXXAFLFssX7' }),
  business('Bakso-Cak-Min-Malang', 'Bakso Cak Min Malang', 'kuliner', 'a-2', 'Terkenal dengan konsep prasmanan/pilih sendiri dan paket hemat yang ramah di kantong, dengan suasana asri di sekitar embung.','', { whatsapp: '081235339760',mapsUrl: 'https://maps.app.goo.gl/pfddP5NjNBTgpyK6A' }),
  business('Manis-Juice', 'Manis Juice', 'kuliner', 'a-3', 'menyajikan berbagai pilihan jus buah alami yang menyegarkan untuk menemani waktu olahraga, bersantai sore, maupun nongkrong bersama teman dan keluarga.','', { whatsapp: '0895703273113',mapsUrl: null }),
  business('Lesehan-Tunggak-Semi', 'Lesehan Tunggak Semi', 'kuliner', 'a-4', 'Tempat makan santai berkonsep lesehan yang menyajikan Chicken Steak krispi dengan kuah gurih, sayur, dan kentang.','', { whatsapp: '0895402621879',mapsUrl: 'https://maps.app.goo.gl/Fqd4A8E2snMfoEvXA' }),
  business('Seblak-Maestro', 'Seblak Maestro', 'kuliner', 'a-5', 'Seblak ala Sunda dengan sistem ambil topping sendiri (prasmanan) dan dimasak dadakan; kuahnya beraroma kencur dengan pilihan rasa pedas atau gurih.','', { whatsapp: '085712880057',mapsUrl: 'https://maps.app.goo.gl/pzcg4kqvozBjUund6' }),
  business('Buah-Haus', 'Buah Haus', 'kuliner', 'a-6', 'Kedai minuman dan aneka jus buah segar di kawasan Lapangan Potorono.','', { whatsapp: '082132614391',mapsUrl: 'https://maps.app.goo.gl/LSdcTMvCb2DNVToH6' }),
  business('Warung-Mba-Atun', 'Warung Mba Atun', 'kuliner', 'b-1', 'menyajikan masakan rumahan, bubur, soto ayam, dan gorengan.','', { whatsapp: '085848819814',mapsUrl: 'https://maps.app.goo.gl/6fPCMg5tmeHvNpLN7' }),
  business('Plataran-Santai-(PLASA)', 'PLataran Santai (PLASA)', 'kuliner', 'b-2', 'Tersedia berbagai pilihan makanan ringan hingga menu sarapan seperti bubur nasi, nasi goreng, mi goreng, serta aneka minuman kopi dan teh.','', { whatsapp: '081578852658',mapsUrl: 'https://maps.app.goo.gl/WUjwdDwyUqQZyHYg8' }),
  business('Warung-MBah-Marlin', 'Warung Mbah Marlin', 'kuliner', 'b-3', 'warung makan dan minuman santai di kawasan Embung Potorono.','', { whatsapp: null,mapsUrl: 'https://maps.app.goo.gl/4EK9KrHvTfm7TQRG6' }),
  business('Kopi-Potorono', 'Kopi Potorono', 'kuliner', 'b-4', 'Tempat nongkrong santai sekaligus nyaman untuk bekerja jarak jauh (remote working) dengan pemandangan alam terbuka di sekitar embung.','', { whatsapp: '082287777763',mapsUrl: 'https://maps.app.goo.gl/gJQk9z3FDUB7Pifr6' }),
  business('Warung-Kelontong-Bu-Mus', 'Warung Kelontong Bu Mus', 'kuliner', 'b-5', 'Warung ini menyediakan berbagai kebutuhan pokok sehari-hari dan sayuran segar untuk keperluan belanja praktis warga sekitar.','', { whatsapp: null,mapsUrl: 'https://maps.app.goo.gl/88QQVEjBD8tGU58i6' }),
  business('Friend-Tailor', 'Friend Tailor', 'jasa', 'a-7', 'Jasa jahit pakaian dan permak untuk kebutuhan sehari-hari.', 'Layanan mencakup penyesuaian ukuran, perbaikan jahitan, serta pembuatan pakaian sesuai pesanan.', { whatsapp: '081326024588',mapsUrl: 'https://maps.app.goo.gl/MN1TMoV2a3UdEaYS6' }),
  business('Pakan-Burung-dan Ternak-Pak-Beni', 'Ternak Pak Beni', 'agribisnis', 'a-8', 'Toko penyedia aneka pakan burung, dan ternak, sangkar, burung peliharaan, obat-obatan, serta aksesori lengkap.','', { whatsapp: '088297112041',mapsUrl: 'https://maps.app.goo.gl/L5MjamXVVuqtcAsi7' }),
  business('Toko-Buah-Hidroponik', 'Toko Buah Hidroponik', 'agribisnis', 'b-0', 'Buah hasil budidaya hidroponik seperti melon premium.','', { whatsapp: '08989228995',mapsUrl: 'https://maps.app.goo.gl/C3xc4633ZwW1Xmt28' }),
]
