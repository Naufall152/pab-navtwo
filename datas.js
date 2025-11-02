const datas = [
  {
    id: 1,
    date: "10 Oktober 2023",
    title:
      "Dorong Pengembangan UMKM, IT Telkom Surabaya Gandeng UD Rozi dalam Pembuatan Website",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/Salinan-IMG_0823-768x512.jpg",
    content:
      "Sebagai bentuk dukungan terhadap pengembangan UMKM di era digital, IT Telkom Surabaya bekerja sama dengan UD Rozi dalam pembuatan website promosi produk lokal. Kolaborasi ini bertujuan untuk membantu pelaku UMKM memperluas pasar melalui digitalisasi, serta memberikan kesempatan bagi mahasiswa untuk menerapkan ilmu mereka dalam proyek nyata.",
  },
  {
    id: 2,
    date: "10 Oktober 2023",
    title: "Mahasiswa ITTelkom Surabaya Menang Kompetisi di New Delhi",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/asdfghjk-768x492.jpg",
    content:
      "Tim mahasiswa IT Telkom Surabaya berhasil meraih juara dalam kompetisi teknologi internasional yang digelar di New Delhi, India. Dalam ajang tersebut, tim menampilkan inovasi berbasis Internet of Things (IoT) yang dinilai mampu memberikan solusi efektif terhadap permasalahan lingkungan. Prestasi ini menunjukkan kualitas dan daya saing mahasiswa di kancah global.",
  },
  {
    id: 3,
    date: "10 Oktober 2023",
    title:
      "Benarkah Generasi Baru Generasi Strawberi? Ayo Belajar Growth Mindset dari Kampus ITTelkom Surabaya",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/asdfghkl-768x472.jpg",
    content:
      "Istilah 'Generasi Strawberi' sering digunakan untuk menggambarkan anak muda yang dianggap mudah menyerah. Melalui kegiatan seminar dan pembinaan karakter, IT Telkom Surabaya mengajak mahasiswa untuk mengubah pola pikir menjadi growth mindset. Tujuannya agar mahasiswa lebih tangguh dalam menghadapi tantangan masa depan dan siap bersaing di dunia kerja.",
  },
  {
    id: 4,
    date: "10 Oktober 2023",
    title: "4 Industri Tahan Resesi! Pastikan Kemampuanmu Termasuk Di Dalamnya",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/mbacay-768x512.jpg",
    content:
      "IT Telkom Surabaya memaparkan empat sektor industri yang dinilai tetap stabil di tengah ancaman resesi, yaitu teknologi informasi, kesehatan, pendidikan, dan logistik. Mahasiswa diharapkan dapat mempersiapkan diri dengan meningkatkan kompetensi digital serta memahami tren industri agar tetap relevan di masa depan.",
  },
  {
    id: 5,
    date: "10 Oktober 2023",
    title:
      "Selamat Datang Mahasiswa Baru, PKKMB ITTelkom Surabaya Berlangsung Secara Luring",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/09/DSC_1931-768x512.jpg",
    content:
      "IT Telkom Surabaya menyambut kedatangan mahasiswa baru tahun akademik 2023/2024 melalui kegiatan PKKMB yang digelar secara luring. Acara ini bertujuan memperkenalkan kehidupan kampus, budaya akademik, serta menanamkan semangat Telkom Values kepada seluruh mahasiswa baru agar siap menempuh perjalanan studi di kampus teknologi terbaik di Surabaya.",
  },
  {
    id: 6,
    date: "10 Oktober 2023",
    title:
      "Dorong Pengembangan UMKM, IT Telkom Surabaya Gandeng UD Rozi dalam Pembuatan Website",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/Salinan-IMG_0823-768x512.jpg",
    content:
      "Melalui program kolaborasi bersama UMKM, IT Telkom Surabaya membantu UD Rozi dalam pembuatan website resmi untuk memperluas jangkauan pasar. Mahasiswa yang terlibat dalam proyek ini mendapatkan pengalaman langsung di bidang pengembangan web dan strategi pemasaran digital.",
  },
  {
    id: 7,
    date: "10 Oktober 2023",
    title: "Mahasiswa ITTelkom Surabaya Menang Kompetisi di New Delhi",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/asdfghjk-768x492.jpg",
    content:
      "Kemenangan mahasiswa IT Telkom Surabaya di kompetisi internasional di New Delhi menjadi bukti nyata kemampuan mereka dalam berinovasi. Proyek yang diusung menitikberatkan pada solusi berbasis teknologi ramah lingkungan yang bisa diterapkan di berbagai sektor industri.",
  },
  {
    id: 8,
    date: "10 Oktober 2023",
    title:
      "Benarkah Generasi Baru Generasi Strawberi? Ayo Belajar Growth Mindset dari Kampus ITTelkom Surabaya",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/asdfghkl-768x472.jpg",
    content:
      "Melalui workshop bertema 'Growth Mindset untuk Generasi Digital', IT Telkom Surabaya mengajak mahasiswa untuk tidak mudah menyerah dan terus berkembang. Kegiatan ini diharapkan mampu membentuk karakter unggul dan pantang menyerah bagi generasi muda.",
  },
  {
    id: 9,
    date: "10 Oktober 2023",
    title: "4 Industri Tahan Resesi! Pastikan Kemampuanmu Termasuk Di Dalamnya",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/mbacay-768x512.jpg",
    content:
      "Dalam seminar ekonomi kreatif, dosen IT Telkom Surabaya menjelaskan bahwa teknologi informasi menjadi sektor yang paling adaptif menghadapi perubahan ekonomi global. Mahasiswa diimbau untuk terus belajar keterampilan digital agar siap menghadapi tantangan ekonomi masa depan.",
  },
  {
    id: 10,
    date: "10 Oktober 2023",
    title:
      "Selamat Datang Mahasiswa Baru, PKKMB ITTelkom Surabaya Berlangsung Secara Luring",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/09/DSC_1931-768x512.jpg",
    content:
      "Ratusan mahasiswa baru IT Telkom Surabaya mengikuti kegiatan PKKMB dengan penuh antusias. Rangkaian kegiatan ini diisi dengan pengenalan visi kampus, kegiatan akademik, dan pengenalan berbagai unit kegiatan mahasiswa (UKM) yang aktif di lingkungan kampus.",
  },
  {
    id: 11,
    date: "10 Oktober 2023",
    title:
      "Kolaborasi IT Telkom Surabaya dan Industri: Menyiapkan SDM Digital Unggul",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/11/industry-768x512.jpg",
    content:
      "IT Telkom Surabaya menjalin kerja sama strategis dengan sejumlah perusahaan teknologi nasional untuk memperkuat link and match antara kampus dan industri. Program ini meliputi magang, riset terapan, dan kuliah tamu untuk mempercepat kesiapan mahasiswa menghadapi dunia kerja digital.",
  },
  {
    id: 12,
    date: "11 Oktober 2023",
    title:
      "Mahasiswa IT Telkom Surabaya Ciptakan Aplikasi Peduli Lingkungan",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/12/innovation-768x512.jpg",
    content:
      "Sekelompok mahasiswa IT Telkom Surabaya berhasil mengembangkan aplikasi berbasis Android yang mendorong masyarakat untuk melakukan daur ulang sampah rumah tangga. Aplikasi ini dirancang agar pengguna dapat menukar sampah dengan poin yang bisa ditukar menjadi hadiah menarik.",
  },
  {
    id: 13,
    date: "12 Oktober 2023",
    title:
      "Dosen IT Telkom Surabaya Gelar Pelatihan Keamanan Siber untuk Guru SMK",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/cybersecurity-768x512.jpg",
    content:
      "Tim dosen dari IT Telkom Surabaya mengadakan pelatihan keamanan siber bagi guru-guru SMK di Surabaya. Pelatihan ini bertujuan untuk meningkatkan pemahaman tentang ancaman digital dan pentingnya keamanan data di lingkungan pendidikan.",
  },
  {
    id: 14,
    date: "13 Oktober 2023",
    title:
      "Mahasiswa IT Telkom Surabaya Raih Hibah Riset dari Kemdikbud",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/research-768x512.jpg",
    content:
      "Empat tim mahasiswa IT Telkom Surabaya berhasil lolos dalam program hibah riset yang diselenggarakan oleh Kemdikbud. Penelitian mereka berfokus pada inovasi teknologi untuk mendukung pembangunan berkelanjutan dan pemberdayaan masyarakat.",
  },
  {
    id: 15,
    date: "14 Oktober 2023",
    title:
      "IT Telkom Surabaya Jadi Tuan Rumah Seminar Nasional Teknologi Informasi 2023",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/seminar-768x512.jpg",
    content:
      "Seminar Nasional Teknologi Informasi (SNTI) 2023 digelar di kampus IT Telkom Surabaya dengan menghadirkan pembicara dari industri dan akademisi. Acara ini menjadi wadah untuk berbagi ide, riset, dan inovasi di bidang teknologi terkini.",
  },
  {
    id: 16,
    date: "15 Oktober 2023",
    title:
      "Mahasiswa IT Telkom Surabaya Kembangkan Sistem Absensi Wajah Berbasis AI",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/11/ai-face-768x512.jpg",
    content:
      "Mahasiswa dari jurusan Teknik Komputer IT Telkom Surabaya berhasil membuat sistem absensi otomatis menggunakan pengenalan wajah berbasis kecerdasan buatan. Proyek ini diharapkan dapat meningkatkan efisiensi kehadiran di lingkungan kampus.",
  },
  {
    id: 17,
    date: "15 Oktober 2023",
    title:
      "Kampus IT Telkom Surabaya Dorong Mahasiswa Aktif di Kegiatan Internasional",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/12/international-768x512.jpg",
    content:
      "Untuk memperluas wawasan global, kampus IT Telkom Surabaya mendorong mahasiswa untuk mengikuti program pertukaran pelajar, konferensi, dan kompetisi internasional. Hal ini menjadi bagian dari upaya kampus mencetak lulusan berdaya saing global.",
  },
  {
    id: 18,
    date: "16 Oktober 2023",
    title:
      "Pusat Inovasi IT Telkom Surabaya Resmikan Laboratorium Internet of Things",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/11/iot-lab-768x512.jpg",
    content:
      "Laboratorium Internet of Things (IoT Lab) resmi dibuka di IT Telkom Surabaya sebagai fasilitas pengembangan riset dan inovasi teknologi. Lab ini akan digunakan untuk penelitian mahasiswa dan dosen dalam bidang smart city, industri 4.0, dan sistem cerdas.",
  },
  {
    id: 19,
    date: "16 Oktober 2023",
    title:
      "Pelatihan Digital Marketing untuk UMKM Bersama Mahasiswa IT Telkom Surabaya",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/12/umkm-768x512.jpg",
    content:
      "Mahasiswa IT Telkom Surabaya mengadakan pelatihan digital marketing bagi pelaku UMKM di Surabaya. Dalam kegiatan ini, peserta diajarkan strategi pemasaran online melalui media sosial dan optimasi mesin pencari (SEO).",
  },
  {
    id: 20,
    date: "17 Oktober 2023",
    title:
      "IT Telkom Surabaya Kembangkan Aplikasi Edukasi Anak Berbasis Game Interaktif",
    image:
      "https://ittelkom-sby.ac.id/wp-content/uploads/2022/10/edugame-768x512.jpg",
    content:
      "Tim mahasiswa dari program studi Informatika IT Telkom Surabaya berhasil menciptakan aplikasi edukasi berbasis game interaktif untuk anak-anak usia sekolah dasar. Aplikasi ini dirancang agar belajar menjadi lebih menyenangkan sekaligus mendidik.",
  },
];

export default datas;
