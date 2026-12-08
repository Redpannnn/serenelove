/**
 * Konfigurasi utama website undangan pernikahan
 * The Wedding of Sindi & Hengky
 */

const CDN = "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/SERENE-LOVE";
const GALLERY_CDN = "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/Maestro-Septi";

export const ASSET = {
  /** Video cover (slide 1) */
  cover: `${CDN}/SLIDE1.mp4`,
  /** Video pembuka (slide 2) — QS. Ar-Rum: 21 */
  opening: `${CDN}/SLIDE2.mp4`,
  /** Gambar kartu mempelai (slide 3) — 1080x3350, discroll natural */
  couple: `${CDN}/SLIDE3.jpg`,
  /** Gambar save the date (slide 4) — 1080x1920, ada kotak Hari/Jam/Menit/Detik */
  saveTheDate: `${CDN}/SLIDE4.jpg`,
  /** Gambar slide 6 — setelah amplop digital, sebelum RSVP */
  slide6: `${CDN}/SLIDE6.jpg`,
  /** Wallpaper galeri & amplop digital (slide 5) */
  wallpaper: `${CDN}/BG1.jpg`,
  /** Background RSVP (slide 7) */
  rsvpBg: `${CDN}/BG2.jpg`,
  /** Gambar penutup (slide 8) */
  closing: `${CDN}/SLIDE9.jpg`,
  /** Lagu latar (auto play saat tombol Buka Undangan diklik) */
  music: "https://undanganlink.id/assets/audio/azure-default.mp3",
};

export const GALLERY_PHOTOS = [
  `${GALLERY_CDN}/4.jpg`,
  `${GALLERY_CDN}/5.jpg`,
  `${GALLERY_CDN}/6.jpg`,
  `${GALLERY_CDN}/7.jpg`,
  `${GALLERY_CDN}/8.jpg`,
  `${GALLERY_CDN}/9.jpg`,
];

export const WEDDING = {
  couple: "Sindi & Hengky",
  brideShort: "Sindi",
  groomShort: "Hengky",
  brideFull: "Sindi Septi Zahra",
  groomFull: "Hengky Kurniawan",
  brideParents: "Bapak Tarno  & Ibu Satilah",
  groomParents: "Bapak Mumtaman  & Ibu Iis Winarti",
  /** Target countdown — akad nikah */
  dateISO: "2026-12-20T09:00:00+07:00",
  dateLabel: "Minggu, 20 Desember 2026",
  timeLabel: "Pukul 09.00 WIB - Selesai",
  venue: "Rumah Mempelai Wanita",
  address: "Dusun 04, RT 019/RW 007, Desa sumberrejo",
};

export const GIFTS = [
  { bank: "MANDIRI", account: "1630011226407", holder: "Sindi Septi Zahra" },
];

/**
 * Posisi kotak countdown di SLIDE4.jpg (1080x1920).
 * Diukur langsung dari gambar (persis nempel di kotak putih).
 * Semua nilai dalam persen terhadap ukuran asli gambar.
 */
export const COUNTDOWN_BOX = {
  videoW: 1080,
  videoH: 1920,
  /** Pusat-x tiap kotak (4 kotak: Hari, Jam, Menit, Detik) */
  centersX: [16.62, 38.89, 61.11, 83.38],
  /** Pusat-y kotak */
  centerY: 85.52,
  /** Pusat-y angka (sedikit di atas label yang sudah ada di gambar) */
  numY: 84.4,
  /** Lebar kotak dalam persen lebar gambar */
  boxW: 13.9,
};
