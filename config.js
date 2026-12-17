/* =========================================================
   SEMUA ISI BISA DIGANTI DI SINI
   ========================================================= */
window.GIFT = {
  to: "Naysa",
  from: "Keenan",

  // judul di cover buku
  coverTitle: "Naysa is pretty girl",

  // keterangan yang muncul waktu foto diklik
  caption: "beautiful girl",

  // surat
  letter: {
    title: "A little letter for you",
    greeting: "Dear Acaa,",
    paragraphs: [
      "Terimakasih telah ada dan hadir di dunia, Segala puji bagi-Nya yang telah menghadirkan kamu ke dalam hidup manusia yang selalu berjalan dalam bayang-bayang bumi.",
      "Berhari-hari larut dalam relung ombak yang tak kunjung berhenti—membuat burung pembawa kabar tidak dapat membawakan berita kepastian.",
      "Sama dengan halnya cinta yang tak dapat ku balas saat ini, aku tidak ingin menyakitimu lebih dalam wanita yang aku sayangi, aku adalah keruh yang membawa petang dalam hidup manusia lain. Segala puji semesta telah melahirkan wanita seindah dirimu.",
      "Kelak, jika jiwa ini telah bersedia, semoga manusia yang telah berwarna ini dapat berjalan bersamamu menuju bahagia yang selama ini kau nantikan.",
    ],
    signoff: "-Keenan, your loving boy, maybe?",
  },

  // lagu
  youtube: { id: "HtWjEHbl0Q4", title: "Stuck", artist: "LANY" },
  // lagu di halaman buket: pemutar Spotify asli (kayak di video).
  // startSeconds = detik mulai bagian reff (sekitar detik 32).
  // Lompat ke reff cuma jalan kalau browsernya udah login Spotify;
  // kalau belum login, Spotify cuma kasih cuplikan 30 detik dari bagian yang mereka pilih.
  song: { spotifyId: "3l1grOhgJQG4E1E2MjfHWG", startSeconds: 32, title: "XXL", artist: "LANY" },

  // peta kenangan (tempat wisata di Sumatra) — photo = nomor foto
  places: [
    { name: "Masjid Raya Baiturrahman", city: "Banda Aceh", lat: 5.5536, lng: 95.3175, photo: 18 },
    { name: "Istana Maimun", city: "Medan", lat: 3.5752, lng: 98.6837, photo: 9 },
    { name: "Danau Toba", city: "Sumatera Utara", lat: 2.62, lng: 98.83, photo: 5 },
    { name: "Jam Gadang", city: "Bukittinggi", lat: -0.3051, lng: 100.3693, photo: 11 },
    { name: "Gunung Kerinci", city: "Jambi", lat: -1.697, lng: 101.264, photo: 20 },
    { name: "Pantai Tapak Paderi", city: "Bengkulu", lat: -3.787, lng: 102.25, photo: 3 },
    { name: "Jembatan Ampera", city: "Palembang", lat: -2.9917, lng: 104.7631, photo: 14 },
    { name: "Pulau Pahawang", city: "Lampung", lat: -5.67, lng: 105.21, photo: 16 },
  ],

  // jumlah foto di assets/photos (p01.jpg ... p20.jpg)
  photoCount: 20,
};
