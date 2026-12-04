/**
 * ============================================================================
 * BERKAS DATA PORTOFOLIO WEB DESAIN (MUDAH DIEDIT)
 * ============================================================================
 * Anda cukup mengubah teks, kontak, dan daftar proyek di file ini saja
 * tanpa perlu menyentuh file HTML, CSS, atau JavaScript utama.
 *
 * Panduan singkat:
 * 1. Ubah `brandName`, `whatsappNumber`, dan `emailAddress` sesuai data Anda.
 * 2. Simpan foto/screenshot karya Anda di folder `assets/images/`
 *    lalu tulis lokasinya di `imageUrl`, contoh: "assets/images/web-kopi.png".
 * 3. Jika `imageUrl` dikosongkan (""), website otomatis menampilkan ilustrasi
 *    mockup bawaan yang rapi.
 */

window.PORTFOLIO_DATA = {
  profileData: {
    brandName: "Fadhilul adib",
    roleLabel: "Web Designer & Full-Stack Specialist",
    tagline: "Merancang Website Rapi yang Membantu Bisnis Anda Terlihat Profesional & Siap Menerima Klien",
    bio: "Saya membantu UMKM, brand lokal, dan profesional membangun tampilan website yang modern, cepat dibuka di HP, dan dirancang khusus untuk meningkatkan kepercayaan calon pelanggan.",
    whatsappNumber: "6287857417132", // Ganti dengan nomor WA Anda (awalan 62, tanpa tanda + atau spasi)
    emailAddress: "adibfadhilul@gmail.com", // Ganti dengan email aktif Anda
    location: "Indonesia (Tersedia untuk Proyek Remote)",
    availabilityText: "Terbuka untuk Proyek Baru",
    stats: [
      { label: "Proyek Selesai", value: "12+" },
      { label: "Klien Puas", value: "100%" },
      { label: "Respons Cepat", value: "< 1 Jam" }
    ]
  },

  servicesData: [
    {
      id: "SRV-001",
      title: "Desain Landing Page",
      description: "Halaman khusus promosi produk atau jasa dengan alur baca terstruktur dan tombol ajakan langsung ke WhatsApp.",
      iconKey: "layout"
    },
    {
      id: "SRV-002",
      title: "Website Company Profile",
      description: "Profil usaha digital yang bersih, kredibel, dan nyaman dibuka dari layar HP maupun laptop calon mitra bisnis.",
      iconKey: "briefcase"
    },
    {
      id: "SRV-003",
      title: "Redesign & Katalog Online",
      description: "Memperbarui tampilan website lama yang kaku menjadi lebih segar, ringan, dan memudahkan pembeli melihat produk.",
      iconKey: "sparkles"
    }
  ],

  projectsData: [
    {
      id: "PRJ-202612-001",
      title: "Amber Padel Club — Bandung",
      category: "Landing Page",
      clientName: "Amber Padel Club (Bandung)",
      year: "2026",
      imageUrl: "", // Isi dengan path gambar jika sudah ada, misal: "assets/images/amber-padel.png"
      accentColor: "#D97706",
      summary: "Landing page klub padel di Bandung dengan info fasilitas, ulasan Google 4.9, peta lokasi, dan booking cepat via WhatsApp.",
      problem: "Calon pemain sering kesulitan mengetahui fasilitas court, lokasi persis di Bandung Selatan, dan cara booking jadwal main secara cepat lewat HP.",
      solution: "Merancang landing page ringan bertema Amber yang menampilkan bukti rating 4.9/5, 6 kartu fasilitas utama, ulasan pengunjung, integrasi Google Maps, dan tombol booking langsung ke WhatsApp.",
      tools: ["HTML & CSS", "Responsive Web", "Landing Page", "WhatsApp CTA"],
      demoUrl: "https://amber-padel-club.vercel.app/"
    },
    {
      id: "PRJ-202612-002",
      title: "Arsitektur Ruang Studio",
      category: "Company Profile",
      clientName: "Contoh Slot Proyek 2 (Jasa Konsultan)",
      year: "2026",
      imageUrl: "",
      accentColor: "#0F172A",
      summary: "Website profil firma desain interior dengan galeri proyek rapi dan formulir konsultasi jadwal survei.",
      problem: "Klien potensial sering ragu karena tidak ada tempat resmi untuk melihat portofolio proyek sebelum menghubungi konsultan.",
      solution: "Membangun tampilan minimalis bernuansa bersih yang menonjolkan foto hasil desain ruangan serta alur konsultasi 3 langkah yang jelas.",
      tools: ["UI/UX Design", "Responsive Web", "JavaScript"],
      demoUrl: ""
    },
    {
      id: "PRJ-202612-003",
      title: "Lumina Skincare Store",
      category: "Toko Online",
      clientName: "Contoh Slot Proyek 3 (Brand Kecantikan)",
      year: "2026",
      imageUrl: "",
      accentColor: "#1D4ED8",
      summary: "Etalase produk perawatan kulit dengan filter jenis kulit dan panduan pemakaian interaktif.",
      problem: "Pengunjung sering bingung memilih produk yang cocok untuk jenis kulit mereka sehingga batal checkout.",
      solution: "Menambahkan filter kategori kebutuhan kulit di halaman utama serta ringkasan manfaat singkat di setiap kartu produk.",
      tools: ["Figma", "E-Catalog UI", "Micro-Interactions"],
      demoUrl: ""
    },
    {
      id: "PRJ-202612-004",
      title: "Klinik Gigi Sehat Sentosa",
      category: "Company Profile",
      clientName: "Contoh Slot Proyek 4 (Layanan Kesehatan)",
      year: "2026",
      imageUrl: "",
      accentColor: "#0F766E",
      summary: "Portal informasi layanan dokter gigi keluarga lengkap dengan jadwal praktik dan tombol booking WhatsApp.",
      problem: "Pasien harus bertanya berulang kali di chat untuk mengetahui jam praktik dokter dan daftar layanan perawatan.",
      solution: "Menyusun tabel jadwal praktik yang terbaca utuh di layar HP dan tombol booking yang otomatis mencantumkan layanan pilihan pasien.",
      tools: ["Web Design", "Accessibility", "Mobile UI"],
      demoUrl: ""
    }
  ]
};
