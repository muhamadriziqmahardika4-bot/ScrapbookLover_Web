# Scrapbook untuk Naysa 🌸

Hadiah digital dari **Keenan** untuk **Naysa**:

1. **Lampu gantung lilin**: tap kelima lilin satu per satu. Tiap lilin nyala, muncul ballerina emas di atasnya. Kalau semua udah nyala, tap lagi buat buka bukunya.
2. **Buku scrapbook 3D**: cover "Naysa is pretty girl", terus 6 spread halaman penuh foto, stiker bunga lily, kupu-kupu, peri, dan pita.
3. **Halaman "a little magic" + surat** dari Keenan.
4. **Little pieces of us**: voice note (cuma hiasan), lagu LANY – Stuck (YouTube), dan peta kenangan Sumatra.
5. **Naysa's bouquet**: panel gelap berisi buket bunga, lagu LANY – XXL (Spotify), peta kenangan, dan voice note. Bisa di-scroll waktu halamannya dibesarkan.

## Cara buka di VS Code

1. Buka VS Code → **File → Open Folder…** → pilih folder `naysa-scrapbook`.
2. Install extension **Live Server** (by Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**.

> Wajib pakai Live Server (atau di-upload ke hosting) supaya tombol **Download** bisa jalan.
> Butuh internet untuk font, peta, YouTube, dan Spotify. Kalau offline, peta otomatis diganti versi gambar.

## Cara pakai

- **‹ ›** buat buka halaman (atau panah kiri/kanan di keyboard).
- **Tap halaman** → halamannya dibesarkan. **Tap foto** → muncul kartu foto "beautiful girl".
- **Putar buku 3D**: di mode 3D, tahan & geser (drag) bukunya buat muterin ke segala arah. Klik dua kali (double-tap) buat balikin ke posisi awal.
- **Flat / 3D**: ganti tampilan buku. Di mode Flat, geser kiri/kanan buat buka halaman.
- **There's more here**: langsung loncat ke halaman lagu & peta.
- **❤**: hati beterbangan.
- **Download**: simpan surat + foto sebagai gambar PNG.

## Ganti isi

Semua teks ada di `config.js`: nama, judul cover, caption foto, isi surat, link lagu, dan lokasi peta.

Lagu XXL diputar pakai pemutar Spotify asli. Kalau browsernya udah login Spotify, lagunya otomatis lompat ke detik `startSeconds: 32` (bagian reff) begitu diputar. Kalau belum login, Spotify cuma muterin cuplikan 30 detik. Angka detiknya bisa diubah di `config.js`.

Foto ada di `assets/photos/p01.jpg` … `p20.jpg` (plus thumbnail `t01.jpg` … `t20.jpg` buat pin peta).
Ganti fotonya dengan nama file yang sama kalau mau tukar.
Posisi foto di tiap halaman diatur di `pages.js`.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Halaman utama |
| `style.css` | Semua tampilan |
| `config.js` | Teks, lagu, lokasi peta |
| `pages.js` | Susunan foto & stiker tiap halaman |
| `stickers.js` | Gambar stiker (lily, peri, kupu-kupu, buket, ballerina) |
| `app.js` | Animasi lilin, buku 3D, zoom, peta, tombol-tombol |
| `assets/` | Foto & tekstur kertas/marmer |
