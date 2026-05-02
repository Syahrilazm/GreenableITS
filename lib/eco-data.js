/* =========================================================
   GreenableITS Data
   File: lib/eco-data.js
   Edit isi array di bawah untuk menambah topik/artikel/teknologi.
   ========================================================= */

window.ECO_DATA = {
  topics: [
    {
      icon: "🌍",
      title: "Pengelolaan Lingkungan",
      color: "#10b981",
      description:
        "Strategi menjaga kualitas lingkungan melalui perencanaan, pemantauan, pengendalian pencemaran, dan edukasi publik."
    },
    {
      icon: "💧",
      title: "IPAL dan Air Limbah",
      color: "#06b6d4",
      description:
        "Pengenalan Instalasi Pengolahan Air Limbah, proses biologis, sedimentasi, filtrasi, dan perawatan sistem."
    },
    {
      icon: "♻️",
      title: "Pengelolaan Sampah",
      color: "#84cc16",
      description:
        "Pemilahan sampah, kompos, daur ulang, bank sampah, dan ekonomi sirkular untuk mengurangi residu."
    },
    {
      icon: "☀️",
      title: "Energi Terbarukan",
      color: "#f59e0b",
      description:
        "Informasi panel surya, biomassa, efisiensi energi, dan transisi menuju sumber energi rendah emisi."
    },
    {
      icon: "🚰",
      title: "Konservasi Air",
      color: "#38bdf8",
      description:
        "Pemanenan air hujan, sumur resapan, biopori, efisiensi air, dan perlindungan sumber air bersih."
    },
    {
      icon: "🤖",
      title: "Teknologi Hijau",
      color: "#8b5cf6",
      description:
        "Pemanfaatan IoT, AI, sensor, smart waste, green building, dan data lingkungan untuk keberlanjutan."
    }
  ],

  articles: [
    {
      id: 1,
      category: "IPAL",
      title: "Apa Itu IPAL dan Mengapa Penting?",
      excerpt:
        "IPAL membantu mengolah air limbah sebelum dibuang ke lingkungan agar pencemaran dapat ditekan.",
      readTime: "4 menit",
      date: "2 Mei 2026",
      content:
        "Instalasi Pengolahan Air Limbah atau IPAL adalah sistem yang dirancang untuk menurunkan kandungan pencemar dalam air limbah. Sistem ini dapat digunakan pada rumah tangga, kawasan komunal, hotel, restoran, rumah sakit, hingga industri. Pengolahan biasanya mencakup penyaringan, pengendapan, proses biologis, filtrasi, dan desinfeksi.",
      points: [
        "Mengurangi bau dan pencemaran air.",
        "Mendukung kesehatan masyarakat.",
        "Membantu kepatuhan terhadap standar lingkungan."
      ]
    },
    {
      id: 2,
      category: "Sampah",
      title: "Cara Mengelola Sampah Rumah Tangga",
      excerpt:
        "Mulai dari memilah organik, anorganik, residu, hingga mengolah sampah dapur menjadi kompos.",
      readTime: "5 menit",
      date: "2 Mei 2026",
      content:
        "Pengelolaan sampah rumah tangga dapat dimulai dari pemilahan sederhana. Sampah organik dapat dijadikan kompos, sampah anorganik dapat dipilah untuk didaur ulang, sedangkan residu dibuang sesuai jalur layanan persampahan setempat.",
      points: [
        "Pisahkan sampah organik dan anorganik.",
        "Gunakan kembali wadah atau kemasan yang masih layak.",
        "Kurangi sampah sekali pakai."
      ]
    },
    {
      id: 3,
      category: "Teknologi",
      title: "Sensor untuk Monitoring Kualitas Air",
      excerpt:
        "Sensor pH, suhu, TDS, dan kekeruhan membantu memantau kualitas air secara cepat dan berkala.",
      readTime: "6 menit",
      date: "2 Mei 2026",
      content:
        "Teknologi sensor dapat membantu operator atau komunitas memantau kualitas air. Data seperti pH, suhu, TDS, kekeruhan, dan debit dapat dikirim ke dashboard untuk mendukung pengambilan keputusan.",
      points: [
        "Mendeteksi perubahan kualitas air lebih cepat.",
        "Membantu evaluasi performa IPAL.",
        "Mendukung sistem peringatan dini."
      ]
    },
    {
      id: 4,
      category: "Energi",
      title: "Panel Surya untuk Fasilitas Publik",
      excerpt:
        "Energi surya dapat dipakai untuk lampu taman, pompa air, gedung sekolah, dan fasilitas lingkungan.",
      readTime: "4 menit",
      date: "2 Mei 2026",
      content:
        "Panel surya mengubah cahaya matahari menjadi energi listrik. Teknologi ini dapat membantu mengurangi beban listrik dari energi fosil, terutama pada fasilitas publik seperti lampu jalan, pompa air, sekolah, dan kantor komunitas.",
      points: [
        "Mengurangi emisi dari penggunaan listrik konvensional.",
        "Cocok untuk area dengan paparan matahari tinggi.",
        "Dapat dikombinasikan dengan baterai penyimpanan."
      ]
    },
    {
      id: 5,
      category: "Air",
      title: "Konservasi Air di Kawasan Perkotaan",
      excerpt:
        "Hemat air, biopori, sumur resapan, dan pemanenan air hujan dapat membantu menjaga cadangan air.",
      readTime: "5 menit",
      date: "2 Mei 2026",
      content:
        "Kawasan perkotaan menghadapi tantangan banjir, kekeringan lokal, dan penurunan daya resap tanah. Konservasi air dapat dilakukan melalui pemanenan air hujan, biopori, sumur resapan, taman resapan, serta pengurangan penggunaan air berlebih.",
      points: [
        "Gunakan perlengkapan hemat air.",
        "Perbanyak area resapan.",
        "Manfaatkan air hujan untuk penyiraman tanaman."
      ]
    },
    {
      id: 6,
      category: "Ekonomi Sirkular",
      title: "Ekonomi Sirkular untuk Mengurangi Limbah",
      excerpt:
        "Konsep ekonomi sirkular menjaga material tetap bernilai lebih lama melalui guna ulang dan daur ulang.",
      readTime: "6 menit",
      date: "2 Mei 2026",
      content:
        "Ekonomi sirkular berfokus pada penggunaan sumber daya secara lebih efisien. Produk dirancang agar tahan lama, bisa diperbaiki, digunakan kembali, atau didaur ulang sehingga jumlah limbah akhir dapat dikurangi.",
      points: [
        "Memperpanjang umur pakai produk.",
        "Mendorong perbaikan dan penggunaan ulang.",
        "Mengurangi ketergantungan pada bahan baku baru."
      ]
    }
  ],

  technologies: [
    {
      icon: "📡",
      title: "IoT Monitoring",
      description:
        "Perangkat sensor terhubung internet untuk membaca data lingkungan secara berkala dan real-time."
    },
    {
      icon: "🧠",
      title: "AI Lingkungan",
      description:
        "Analisis data untuk prediksi pencemaran, pola konsumsi energi, dan optimasi pengelolaan sumber daya."
    },
    {
      icon: "🗑️",
      title: "Smart Waste",
      description:
        "Tempat sampah sensor, rute angkut optimal, dan dashboard volume sampah untuk layanan lebih efisien."
    },
    {
      icon: "🏢",
      title: "Green Building",
      description:
        "Bangunan hemat energi dan air melalui desain pasif, material ramah lingkungan, dan monitoring energi."
    },
    {
      icon: "⚗️",
      title: "Bioreaktor",
      description:
        "Teknologi biologis untuk membantu pengolahan limbah organik dan limbah cair secara lebih efektif."
    },
    {
      icon: "☀️",
      title: "Energi Surya",
      description:
        "Pemanfaatan panel surya untuk listrik bersih pada rumah, sekolah, fasilitas publik, dan usaha."
    },
    {
      icon: "🌫️",
      title: "Air Quality Sensor",
      description:
        "Pemantauan partikulat, gas, suhu, dan kelembapan untuk memahami kualitas udara lokal."
    },
    {
      icon: "🌊",
      title: "Water Reuse",
      description:
        "Teknologi pemanfaatan kembali air olahan untuk kebutuhan non-konsumsi sesuai standar."
    }
  ]
};
