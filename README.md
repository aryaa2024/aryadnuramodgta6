# AryaDnura — GTA 6 Mod Menu (PS5 ORI)

Website menu mod GTA VI untuk layanan **AryaDnura** (PS5 Original).  
Customer bisa pilih sendiri mod dari menu (karakter, kendaraan, senjata, uang & progress, world), lalu lanjut langganan member.

## Konsep
- Tampilan menu mod bergaya selector (kategori + toggle/pilih mod)
- Customer centang mod yang diinginkan
- Setelah pilih, diarahkan ke **Langganan Member**
- Harga member: **Rp 1.200.000**
- Benefit: **Free update**

## Fitur
- Menu kategori: Karakter, Kendaraan, Senjata, Uang & Progress, World
- Pilih banyak mod sekaligus
- Ringkasan pilihan otomatis
- Tombol WhatsApp dengan pesan otomatis (isi daftar mod + paket member)
- Responsif (HP/desktop)
- Static site (tanpa backend)

## Cara pakai
1. Buka website.
2. Pilih mod dari menu.
3. Ganti nomor WhatsApp tujuan (format `62...`) di bagian order.
4. Klik **Chat WhatsApp & Langganan**.

## Edit konten
- Daftar mod & kategori: `app.js` (`CATEGORIES` dan `MODS`)
- Harga member / teks: `app.js` (`PRICE_MEMBER_LABEL`) dan `index.html`
- Nomor WA default: `app.js` (`WA_DEFAULT`) dan value input di `index.html`

## Deploy
Sudah bisa di-deploy sebagai Cloudflare Pages static site.
- Build command: *(kosong)*
- Output directory: `/`

## Catatan
Website ini adalah menu/katalog layanan (tidak terhubung langsung ke aplikasi SaveGarage).  
Bukan produk resmi dan tidak berafiliasi dengan Rockstar Games / Take-Two Interactive.
