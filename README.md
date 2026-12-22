# AryaDnura — GTA 6 Mod Menu (PS5 ORI)

Website katalog & pemesanan member **AryaDnura GTA 6 Mod Menu untuk PS5 ORI**.
Harga member **Rp 1.200.000** · **Free update**.

## Fitur utama
- **Katalog lengkap 1.447 item + gambar** (sumber: thegtamap.com, gambar diunduh lokal ke `public/assets/img/`):
  - 30 Karakter
  - 618 Baju / Outfit (Lucia & Jason, 9 slot)
  - 603 Mobil
  - 196 Senjata
- **Top 3 Member dengan mahkota** di halaman awal: Bos Kevin 👑, Bos Dito 👑, Bos Riko 👑 (bisa diubah owner).
- **Musik autoplay**: Iron Maiden — The Trooper (`public/assets/audio/iron-maiden-the-trooper.mp3`), bisa dimatikan/nyalakan lewat tombol 🔊 di pojok kiri bawah. Kalau browser memblokir autoplay, musik langsung jalan saat pengunjung pertama kali klik/tekan tombol.
- **WhatsApp langsung**: `0881-0117-48883` (`62881011748883`).
- **Daftar nama member** di halaman awal (dari database D1).
- **Detail list mod khusus member**: pengunjung biasa melihat menu kategori + pratinjau terkunci + ajakan bayar; setelah login member, katalog penuh dengan pencarian, filter, pilihan item, simpan pilihan, dan order WhatsApp otomatis.
- **Panel Owner** (`/admin`): buat ID + password member baru, reset password, atur mahkota top 3, aktifkan/nonaktifkan/hapus akun, salin kredensial untuk dikirim ke customer.
- Database: **Cloudflare D1** (`aryadnura-members`), sesi login pakai cookie HttpOnly bertanda tangan HMAC + password PBKDF2-SHA256.

## Konfigurasi penting
| Yang mau diubah | File / tempat |
|---|---|
| Nomor WhatsApp tujuan | `public/config.js` → `waNumber` (`62881011748883`, format `62...`) |
| Musik latar | `public/config.js` → `musicSrc` + file di `public/assets/audio/` |
| Harga / teks paket | `public/config.js` → `priceLabel` |
| Katalog & gambar | `private/catalog.json` + `public/assets/img/` (regenerate: `node scripts/build-catalog.js`) |
| Login Owner (default) | `aryadnura` / `AryaDnura#2026` — **ubah segera** lewat Panel Owner → *Edit / Reset Pass* |
| Secret auth | Cloudflare Pages secret `AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` |

## Deploy
```powershell
git add -A; git commit -m "update"; git push origin main
npx wrangler pages deploy public --project-name aryadnuramodgta6 --branch main --commit-dirty=true
```
`wrangler.toml` sudah berisi binding D1 (`DB`) dan `pages_build_output_dir = "public"`.
Skema & seed top 3: `schema.sql` (dijalankan via `npx wrangler d1 execute aryadnura-members --remote --file=schema.sql`).

## Catatan
- Ini katalog/menu order layanan, **tidak terhubung langsung** ke aplikasi game/SaveGarage.
- Bukan produk resmi dan tidak berafiliasi dengan Rockstar Games / Take-Two Interactive.
