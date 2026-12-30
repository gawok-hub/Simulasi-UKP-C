import { Question } from '../types/exam';

export const EXAM_DURATION_SECONDS = 10800; // 180 menit (3 jam)
export const PASSING_GRADE = 60; // Ambang batas kelulusan UKP Tingkat C (skala 100)

export const SUBJECT_ORDER = [
  "Pajak Internasional & P3B",
  "PPh Badan & BUT",
  "PPh Pot/Put Lanjutan",
  "Akuntansi Perpajakan Lanjutan",
  "PPN dan SPT PPN Lanjutan",
  "KUP, PPSP, PP & Sengketa",
  "PPh OP & Ekspatriat",
  "PBB-P5L",
  "Bea Meterai",
  "Etika Profesi Konsultan Pajak"
] as const;

export const DEFAULT_QUESTIONS: Question[] = [
  {
    "id": 1,
    "subject": "Pajak Internasional & P3B",
    "question": "Tuan Kenji merupakan warga negara Jepang yang tinggal dan bekerja di Indonesia selama 210 hari dalam jangka waktu 12 bulan pada tahun 2026. Berdasarkan hukum domestik kedua negara, ia dianggap sebagai subjek pajak dalam negeri baik di Indonesia maupun di Jepang (dual residence). Dalam menerapkan tie-breaker rule sesuai Pasal 4 ayat (2) P3B Indonesia–Jepang (OECD Model), kriteria pertama yang diuji untuk menentukan negara domisili adalah...",
    "options": {
      "A": "Tempat tinggal tetap yang tersedia baginya (permanent home).",
      "B": "Pusat kepentingan vital (centre of vital interests).",
      "C": "Tempat tinggal yang biasa ia tempati (habitual abode).",
      "D": "Kewarganegaraan (nationality)."
    },
    "correct_option": "A",
    "explanation": "Urutan tie-breaker rule Pasal 4 ayat (2) OECD Model untuk orang pribadi adalah: (1) Permanent home, (2) Centre of vital interests, (3) Habitual abode, (4) Nationality, dan (5) Mutual Agreement Procedure (MAP)."
  },
  {
    "id": 2,
    "subject": "Pajak Internasional & P3B",
    "question": "Beta Pte. Ltd. (berdomisili di negara mitra P3B) memiliki dua perusahaan induk yang sama-sama berkedudukan di Indonesia dan juga di Negara Y. Berdasarkan ketentuan P3B yang mengadopsi Pasal 4 ayat (3) OECD Model versi sebelum 2017, apabila suatu badan berstatus dual resident, negara domisili untuk tujuan P3B ditentukan berdasarkan...",
    "options": {
      "A": "Negara tempat badan tersebut pertama kali didirikan berdasarkan akta notaris.",
      "B": "Negara yang mengenakan tarif PPh Badan lebih tinggi.",
      "C": "Negara dengan jumlah pemegang saham terbesar.",
      "D": "Negara tempat manajemen efektif berada (place of effective management)."
    },
    "correct_option": "D",
    "explanation": "Sebelum pembaruan OECD Model 2017, Pasal 4 ayat (3) menentukan domisili badan dual resident berdasarkan Place of Effective Management (POEM). Pada OECD Model 2017 ke atas (dan MLI tertentu), penentuannya dilakukan melalui kesepakatan bersama (MAP)."
  },
  {
    "id": 3,
    "subject": "Pajak Internasional & P3B",
    "question": "Alpha Inc. (perusahaan konsultan di Negara X yang memiliki P3B dengan Indonesia) mengirimkan 3 orang tenaga ahlinya untuk memberikan jasa konsultansi manajemen di PT Nusantara (Jakarta) dalam proyek yang berlangsung secara bertahap: Tahap I selama 40 hari (Jan–Feb 2026), Tahap II selama 55 hari (Mei–Jul 2026), dan Tahap III selama 35 hari (Okt–Nov 2026). Apabila P3B Indonesia–Negara X menetapkan time test BUT Jasa (service PE) selama 90 hari dalam periode 12 bulan, bagaimanakah status perpajakan Alpha Inc.?",
    "options": {
      "A": "Membentuk BUT di Indonesia karena akumulasi keberadaan tenaga ahli mencapai 130 hari dalam periode 12 bulan.",
      "B": "Tidak membentuk BUT karena setiap tahap proyek berlangsung kurang dari 90 hari.",
      "C": "Tidak membentuk BUT karena jasa konsultansi selalu dikenai PPh Pasal 26 tarif 10%.",
      "D": "Membentuk BUT hanya apabila total nilai kontrak melebihi Rp4.800.000.000."
    },
    "correct_option": "A",
    "explanation": "Dalam penghitungan time test BUT Jasa (UN Model / banyak P3B Indonesia), hari kehadiran dari proyek yang sama atau berkaitan diakumulasikan dalam periode 12 bulan: 40 + 55 + 35 = 130 hari (> 90 hari), sehingga membentuk BUT di Indonesia."
  },
  {
    "id": 4,
    "subject": "Pajak Internasional & P3B",
    "question": "Berdasarkan Pasal 5 ayat (4) OECD Model (dan P3B Indonesia pada umumnya), kegiatan berikut yang dilakukan oleh perusahaan luar negeri melalui suatu tempat tetap di Indonesia dikecualikan dari pengertian Bentuk Usaha Tetap (karena bersifat persiapan atau penunjang/preparatory or auxiliary), kecuali...",
    "options": {
      "A": "Penggunaan fasilitas semata-mata untuk tujuan penyimpanan, pameran, atau pengiriman barang milik perusahaan.",
      "B": "Pemeliharaan tempat usaha tetap semata-mata untuk tujuan pembelian barang atau pengumpulan informasi bagi perusahaan.",
      "C": "Pengelolaan persediaan barang milik perusahaan semata-mata untuk diolah oleh perusahaan lain.",
      "D": "Pemeliharaan kantor cabang di Jakarta yang menandatangani kontrak penjualan secara rutin atas nama kantor pusat."
    },
    "correct_option": "D",
    "explanation": "Menandatangani kontrak penjualan secara rutin atas nama kantor pusat bukan merupakan kegiatan persiapan/penunjang, melainkan membentuk dependent agent PE (Pasal 5 ayat (5)) atau fixed place PE apabila dilakukan melalui tempat usaha tetap."
  },
  {
    "id": 5,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Sentra Indonesia membayar bunga pinjaman sebesar Rp1.000.000.000 kepada Gamma Holding Ltd. di Negara Z (tarif bunga dalam P3B Indonesia–Negara Z adalah 10%). Hasil pengujian menunjukkan Gamma Holding Ltd. wajib meneruskan 98% arus kas bunga tersebut ke kreditur di negara tax haven dan tidak memiliki kewenangan penuh untuk menentukan pemanfaatan penghasilan tersebut. Bagaimanakah perlakuan PPh Pasal 26 atas pembayaran bunga tersebut sesuai PER-25/PJ/2018?",
    "options": {
      "A": "Berhak menggunakan tarif P3B 10% karena memiliki Form DGT yang dilegalisasi.",
      "B": "Tidak memenuhi syarat Beneficial Owner sehingga tarif P3B ditolak dan dipotong PPh Pasal 26 sebesar 20%.",
      "C": "Dikenakan PPh Pasal 23 sebesar 15% karena dianggap penghasilan dalam negeri.",
      "D": "Dibebaskan dari pemotongan PPh Pasal 26 berdasarkan prinsip non-diskriminasi."
    },
    "correct_option": "B",
    "explanation": "Berdasarkan PER-25/PJ/2018, penerima penghasilan bukan merupakan Beneficial Owner (BO) apabila bertindak sebagai conduit company yang tidak memiliki kendali penuh atas manfaat penghasilan. Akibatnya, manfaat P3B tidak dapat diterapkan dan berlaku tarif domestik PPh Pasal 26 sebesar 20%."
  },
  {
    "id": 6,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Global Indo menguji kewajaran transaksi penjualan barang jadi ke perusahaan afiliasinya di luar negeri. Perusahaan memiliki produk pembanding internal yang sangat andal dan tidak terdapat perbedaan fungsi, aset, maupun risiko (FAR) yang material antara transaksi afiliasi dan transaksi independen. Sesuai PMK Nomor 172 Tahun 2023, metode Transfer Pricing yang paling tepat dipilih adalah...",
    "options": {
      "A": "Transactional Net Margin Method (TNMM).",
      "B": "Comparable Uncontrolled Price (CUP) Method.",
      "C": "Profit Split Method (PSM).",
      "D": "Cost Plus Method (CPM)."
    },
    "correct_option": "B",
    "explanation": "Berdasarkan PMK Nomor 172 Tahun 2023 (most appropriate method), apabila tersedia pembanding internal/eksternal dengan tingkat kesebandingan produk dan kondisi yang sangat tinggi, metode CUP (Comparable Uncontrolled Price) merupakan metode yang paling tepat."
  },
  {
    "id": 7,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Manufaktur Afiliasi memiliki peredaran bruto Tahun Pajak 2024 sebesar Rp65.000.000.000. Pada Tahun Pajak 2025, perusahaan melakukan transaksi afiliasi pembelian bahan baku sebesar Rp25.000.000.000 dan pembayaran royalti sebesar Rp1.500.000.000 kepada induk usaha di luar negeri. Berdasarkan PMK Nomor 172 Tahun 2023, bagaimanakah kewajiban penyelenggaraan Dokumen Penentuan Harga Transfer (TP Doc) untuk Tahun Pajak 2025?",
    "options": {
      "A": "Tidak wajib menyelenggarakan Master File maupun Local File karena transaksi royalti di bawah Rp5 miliar.",
      "B": "Wajib menyelenggarakan Country-by-Country Report (CbCR) saja.",
      "C": "Wajib menyelenggarakan Master File dan Local File karena peredaran bruto tahun sebelumnya melebihi Rp50 miliar.",
      "D": "Hanya wajib menyelenggarakan Local File atas transaksi royalti."
    },
    "correct_option": "C",
    "explanation": "Sesuai PMK 172/2023, Wajib Pajak wajib menyelenggarakan Master File dan Local File apabila memiliki peredaran bruto tahun pajak sebelumnya > Rp50 miliar (atau nilai transaksi afiliasi barang berwujud > Rp20 miliar / jasa-bunga-royalti > Rp5 miliar)."
  },
  {
    "id": 8,
    "subject": "Pajak Internasional & P3B",
    "question": "Berapakah ambang batas (threshold) peredaran bruto konsolidasi grup usaha pada tahun pajak sebelumnya yang mewajibkan Entitas Induk di Indonesia menyelenggarakan dan menyampaikan Laporan per Negara (Country-by-Country Report / CbCR) sesuai PMK Nomor 172 Tahun 2023?",
    "options": {
      "A": "Rp11.000.000.000.000",
      "B": "Rp4.800.000.000.000",
      "C": "Rp500.000.000.000",
      "D": "Rp15.000.000.000.000"
    },
    "correct_option": "A",
    "explanation": "Entitas induk grup usaha di Indonesia wajib menyelenggarakan dan menyampaikan CbCR apabila peredaran bruto konsolidasi grup usaha pada tahun pajak sebelumnya paling sedikit Rp11 triliun (setara EUR 750 juta)."
  },
  {
    "id": 9,
    "subject": "Pajak Internasional & P3B",
    "question": "Berdasarkan hasil pemeriksaan Transfer Pricing terhadap PT Indotech, DJP melakukan koreksi primer (primary adjustment) positif sebesar Rp10.000.000.000 atas kelebihan pembayaran jasa manajemen ke pemegang saham luar negeri di Negara A. Sesuai PMK Nomor 172 Tahun 2023, selisih antara nilai transaksi afiliasi dan harga wajar tersebut diperlakukan sebagai pembagian laba secara tidak langsung (secondary adjustment) yang dikenai...",
    "options": {
      "A": "PPN atas impor jasa sebesar 11%.",
      "B": "Dividen terselubung yang terutang PPh Pasal 26 (atau PPh Pasal 4 ayat (2)/23 bagi penerima dalam negeri) sesuai ketentuan yang berlaku.",
      "C": "Denda administrasi Pasal 7 UU KUP sebesar Rp1.000.000.",
      "D": "Tidak menimbulkan konsekuensi pajak lain apabila WP menyetujui koreksi primer."
    },
    "correct_option": "B",
    "explanation": "PMK 172/2023 mengatur bahwa selisih hasil koreksi primer yang tidak sesuai prinsip kewajaran dan kelaziman usaha merupakan pembagian laba secara tidak langsung (dividen terselubung / constructive dividend) yang terutang PPh sesuai ketentuan, kecuali WP merepatriasi dana dan memenuhi syarat pengecualian."
  },
  {
    "id": 10,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Indo Holding (Wajib Pajak Badan Dalam Negeri) memiliki kepemilikan saham langsung sebesar 60% pada Zeta Ltd. di negara dengan tarif pajak rendah (non-bursa). Sepanjang Tahun Pajak 2025, Zeta Ltd. memperoleh penghasilan pasif berupa bunga dan royalti serta tidak membagikan dividen kepada PT Indo Holding. Sesuai Pasal 18 ayat (2) UU PPh dan PMK Nomor 93/PMK.03/2019 (CFC Rule), kapan saat diperolehnya dividen yang ditetapkan (deemed dividend) oleh PT Indo Holding?",
    "options": {
      "A": "Pada saat RUPS Zeta Ltd. menyetujui pembagian dividen.",
      "B": "Pada tanggal 31 Desember tahun buku Zeta Ltd.",
      "C": "Pada akhir bulan keempat setelah berakhirnya batas waktu penyampaian SPT Tahunan PPh Badan Zeta Ltd. (atau bulan ketujuh setelah tahun pajak berakhir jika tidak ada batas waktu SPT).",
      "D": "Pada saat dana ditransfer ke rekening bank di Indonesia."
    },
    "correct_option": "C",
    "explanation": "Sesuai PMK 93/PMK.03/2019, saat diperolehnya deemed dividend adalah akhir bulan ke-4 setelah batas waktu penyampaian SPT Tahunan PPh Badan BULN non-bursa (atau akhir bulan ke-7 setelah berakhirnya tahun pajak jika tidak ada kewajiban/batas waktu penyampaian SPT)."
  },
  {
    "id": 11,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Megah Perkasa (bukan sektor perbankan, pertambangan kontrak karya, atau infrastruktur tertentu) memiliki rata-rata saldo utang tahun 2025 sebesar Rp600.000.000.000 dan rata-rata saldo modal sebesar Rp100.000.000.000. Total biaya pinjaman tahun 2025 adalah Rp48.000.000.000. Berdasarkan ketentuan perbandingan utang dan modal (Debt-to-Equity Ratio 4:1) dalam PMK Nomor 169/PMK.010/2015, berapakah biaya pinjaman yang dapat dibebankan secara fiskal?",
    "options": {
      "A": "Rp48.000.000.000",
      "B": "Rp12.000.000.000",
      "C": "Rp24.000.000.000",
      "D": "Rp32.000.000.000"
    },
    "correct_option": "D",
    "explanation": "DER aktual = 600 / 100 = 6:1, melebihi batas maksimal 4:1. Biaya pinjaman yang dapat dibebankan = (4 / 6) x Rp48.000.000.000 = Rp32.000.000.000. Sisanya Rp16.000.000.000 dikoreksi fiskal positif."
  },
  {
    "id": 12,
    "subject": "Pajak Internasional & P3B",
    "question": "Berdasarkan Pasal 13 ayat (4) OECD Model mengenai Capital Gains atas pengalihan saham, negara sumber (tempat perusahaan berada) berhak mengenakan pajak atas keuntungan penjualan saham apabila lebih dari 50% nilai saham perusahaan tersebut berasal secara langsung maupun tidak langsung dari...",
    "options": {
      "A": "Piutang dagang kepada pelanggan domestik.",
      "B": "Harta tak bergerak (immovable property) yang berada di negara sumber.",
      "C": "Merek dagang dan paten internasional.",
      "D": "Kas dan setara kas pada bank lokal."
    },
    "correct_option": "B",
    "explanation": "Pasal 13 ayat (4) OECD Model (land-rich company clause) memberikan hak pemajakan kepada negara sumber atas capital gains dari pengalihan saham yang lebih dari 50% nilainya berasal dari harta tak bergerak di negara sumber tersebut."
  },
  {
    "id": 13,
    "subject": "Pajak Internasional & P3B",
    "question": "Dalam implementasi Pajak Minimum Global (Global Minimum Tax / Pillar Two OECD) di Indonesia berdasarkan PMK Nomor 136 Tahun 2024, berapakah tarif pajak efektif minimum (minimum Effective Tax Rate) dan ambang batas pendapatan konsolidasi grup perusahaan multinasional (MNE) yang tercakup?",
    "options": {
      "A": "Tarif minimum 10%; pendapatan konsolidasi paling sedikit Rp11 triliun setiap tahun.",
      "B": "Tarif minimum 12,5%; pendapatan konsolidasi paling sedikit EUR 500 juta.",
      "C": "Tarif minimum 15%; pendapatan konsolidasi paling sedikit EUR 750 juta pada minimal 2 dari 4 tahun pajak sebelum tahun pajak berjalan.",
      "D": "Tarif minimum 20%; pendapatan konsolidasi paling sedikit USD 1 miliar."
    },
    "correct_option": "C",
    "explanation": "PMK Nomor 136 Tahun 2024 menerapkan GloBE Rules (Pillar Two) dengan tarif pajak efektif minimum 15% bagi grup MNE yang memiliki pendapatan tahunan konsolidasi paling sedikit EUR 750 juta dalam sedikitnya 2 dari 4 tahun pajak sebelumnya."
  },
  {
    "id": 14,
    "subject": "Pajak Internasional & P3B",
    "question": "Berdasarkan prinsip OECD Transfer Pricing Guidelines dan PMK 172/2023, dalam menerapkan Analisis Kesebandingan (Comparability Analysis), lima faktor kesebandingan utama yang wajib dievaluasi meliputi seluruh hal berikut, kecuali...",
    "options": {
      "A": "Ketentuan kontraktual (contractual terms).",
      "B": "Analisis fungsi, aset, dan risiko (FAR analysis).",
      "C": "Karakteristik barang atau jasa serta kondisi ekonomi dan strategi bisnis.",
      "D": "Perbedaan mata uang pelaporan keuangan pembanding tanpa pengaruh ekonomi."
    },
    "correct_option": "D",
    "explanation": "Lima faktor kesebandingan adalah: (1) karakteristik barang/jasa, (2) analisis fungsi, aset, dan risiko (FAR), (3) ketentuan kontraktual, (4) kondisi ekonomi, dan (5) strategi bisnis."
  },
  {
    "id": 15,
    "subject": "Pajak Internasional & P3B",
    "question": "PT Nusantara menggunakan jasa pengujian kewajaran Transfer Pricing dengan Profit Split Method (PSM). Pada kondisi bisnis seperti apakah metode Profit Split paling tepat digunakan sesuai PMK Nomor 172 Tahun 2023?",
    "options": {
      "A": "Untuk perusahaan distributor rutin yang tidak memiliki aset tidak berwujud bernilai tinggi.",
      "B": "Untuk perusahaan manufaktur maklon (toll manufacturing) dengan risiko terbatas.",
      "C": "Ketika tersedia data harga pasar barang komoditas sejenis di bursa berjangka.",
      "D": "Ketika kedua pihak transaksi afiliasi memberikan kontribusi unik dan bernilai tinggi (unique and valuable contributions) atau melakukan operasi bisnis yang sangat terintegrasi."
    },
    "correct_option": "D",
    "explanation": "PSM paling tepat digunakan ketika para pihak yang berafiliasi memberikan kontribusi unik dan bernilai tinggi (mis. intangible assets unik) atau kegiatan usahanya sangat terintegrasi sehingga sulit diuji secara sepihak."
  },
  {
    "id": 16,
    "subject": "Pajak Internasional & P3B",
    "question": "Tujuan utama Multilateral Convention to Implement Tax Treaty Related Measures to Prevent Base Erosion and Profit Shifting (MLI) yang diratifikasi Indonesia melalui Perpres Nomor 77 Tahun 2019 adalah...",
    "options": {
      "A": "Menghapus seluruh tarif pemotongan PPh Pasal 26 lintas negara menjadi 0%.",
      "B": "Memodifikasi jaringan P3B bilateral secara serentak tanpa harus melakukan renegosiasi satu per satu guna mencegah penyalahgunaan P3B dan penghindaran pajak (BEPS).",
      "C": "Menyatukan tarif PPh Badan seluruh negara anggota G20 menjadi 22%.",
      "D": "Menggantikan UU KUP domestik dalam proses pemeriksaan pajak."
    },
    "correct_option": "B",
    "explanation": "MLI (BEPS Action 15) memungkinkan negara penandatangan memperbarui ratusan P3B bilateral secara efisien dan serentak untuk memasukkan klausul anti-abuse seperti Principal Purpose Test (PPT), hybrid mismatch, dan penyempurnaan definisi BUT."
  },
  {
    "id": 17,
    "subject": "Pajak Internasional & P3B",
    "question": "Klausul Principal Purpose Test (PPT) yang dimasukkan melalui MLI ke dalam berbagai P3B Indonesia menegaskan bahwa fasilitas P3B tidak akan diberikan apabila...",
    "options": {
      "A": "Perusahaan luar negeri baru berdiri kurang dari 5 tahun.",
      "B": "Wajib Pajak tidak terdaftar sebagai Pengusaha Kena Pajak (PKP).",
      "C": "Tarif pajak di negara domisili lebih tinggi dari Indonesia.",
      "D": "Memperoleh fasilitas P3B tersebut merupakan salah satu tujuan utama (one of the principal purposes) dari suatu skema atau transaksi yang dilakukan."
    },
    "correct_option": "D",
    "explanation": "Berdasarkan PPT, manfaat P3B ditolak jika dapat disimpulkan secara wajar bahwa memperoleh manfaat tersebut merupakan salah satu tujuan utama dari pengaturan/transaksi, kecuali pemberian manfaat sesuai dengan maksud dan tujuan P3B."
  },
  {
    "id": 18,
    "subject": "Pajak Internasional & P3B",
    "question": "Seorang Wajib Pajak Dalam Negeri mengalami pemajakan berganda akibat koreksi Transfer Pricing oleh otoritas pajak Negara Mitra P3B. Apabila ia mengajukan permohonan Prosedur Persetujuan Bersama (Mutual Agreement Procedure / MAP) kepada DJP sesuai PMK Nomor 172 Tahun 2023, berapakah batas waktu penyampaian permohonan tersebut?",
    "options": {
      "A": "Paling lama 3 bulan sejak diterimanya surat ketetapan pajak.",
      "B": "Paling lama 14 hari sejak pelaksanaan penyitaan.",
      "C": "Sesuai batas waktu dalam P3B (umumnya 3 tahun sejak pemberitahuan pertama tindakan yang mengakibatkan pemajakan tidak sesuai P3B).",
      "D": "Paling lama 10 tahun sejak berakhirnya tahun pajak."
    },
    "correct_option": "C",
    "explanation": "Sesuai PMK 172/2023, permohonan MAP diajukan dalam jangka waktu sebagaimana diatur dalam P3B (umumnya 2–3 tahun sejak pemberitahuan pertama atas tindakan yang menimbulkan pemajakan tidak sesuai P3B)."
  },
  {
    "id": 19,
    "subject": "Pajak Internasional & P3B",
    "question": "Berapakah jangka waktu berlakunya Kesepakatan Harga Transfer (Advance Pricing Agreement / APA) di masa mendatang (APA period) yang paling lama dapat disepakati antara Wajib Pajak dan DJP berdasarkan PMK Nomor 172 Tahun 2023?",
    "options": {
      "A": "Paling lama 2 tahun pajak.",
      "B": "Paling lama 3 tahun pajak.",
      "C": "Paling lama 10 tahun pajak.",
      "D": "Paling lama 5 tahun pajak (dan dapat mencakup roll-back sesuai ketentuan)."
    },
    "correct_option": "D",
    "explanation": "PMK Nomor 172 Tahun 2023 menetapkan periode APA paling lama 5 tahun pajak ke depan setelah tahun pajak diajukannya permohonan APA, serta memungkinkan penerapan mundur (roll-back) jika memenuhi persyaratan."
  },
  {
    "id": 20,
    "subject": "Pajak Internasional & P3B",
    "question": "Dalam konteks pertukaran informasi perpajakan internasional (Exchange of Information / EoI), mekanisme penyampaian informasi keuangan secara berkala dan terjadwal antar yurisdiksi berdasarkan Common Reporting Standard (CRS) disebut...",
    "options": {
      "A": "Automatic Exchange of Information (AEoI).",
      "B": "Spontaneous Exchange of Information.",
      "C": "Exchange of Information on Request (EoIR).",
      "D": "Simultaneous Tax Examination."
    },
    "correct_option": "A",
    "explanation": "AEoI (Automatic Exchange of Information) adalah pertukaran informasi keuangan secara otomatis, berkala, dan sistematis antar negara mitra (misalnya pelaporan rekening keuangan CRS dan CbCR)."
  },
  {
    "id": 21,
    "subject": "PPh Badan & BUT",
    "question": "BUT Konstruksi XYZ (berasal dari Negara Mitra P3B dengan tarif Branch Profit Tax/BPT dalam P3B sebesar 10%) pada Tahun Pajak 2025 memperoleh Penghasilan Kena Pajak di Indonesia sebesar Rp10.000.000.000. Apabila seluruh laba bersih setelah pajak tidak ditanamkan kembali di Indonesia, berapakah Branch Profit Tax (PPh Pasal 26 ayat (4)) yang terutang?",
    "options": {
      "A": "Rp2.200.000.000",
      "B": "Rp1.000.000.000",
      "C": "Rp1.560.000.000",
      "D": "Rp780.000.000"
    },
    "correct_option": "D",
    "explanation": "PPh Badan BUT = 22% x Rp10.000.000.000 = Rp2.200.000.000. Penghasilan Kena Pajak sesudah dikurangi pajak = Rp7.800.000.000. Branch Profit Tax sesuai tarif P3B (10%) = 10% x Rp7.800.000.000 = Rp780.000.000."
  },
  {
    "id": 22,
    "subject": "PPh Badan & BUT",
    "question": "Agar laba bersih sesudah pajak suatu Bentuk Usaha Tetap (BUT) dikecualikan dari pengenaan PPh Pasal 26 ayat (4) (Branch Profit Tax) berdasarkan PMK Nomor 14/PMK.03/2019, penanaman kembali seluruh penghasilan tersebut di Indonesia wajib dilakukan paling lama...",
    "options": {
      "A": "Akhir tahun pajak yang bersangkutan.",
      "B": "Akhir tahun pajak berikutnya setelah tahun pajak diperolehnya penghasilan tersebut.",
      "C": "3 tahun sejak diperolehnya penghasilan.",
      "D": "6 bulan setelah tanggal pembayaran dividen."
    },
    "correct_option": "B",
    "explanation": "Sesuai Pasal 26 ayat (4) UU PPh dan PMK 14/PMK.03/2019, penanaman kembali di Indonesia atas laba setelah pajak BUT harus dilakukan paling lama akhir tahun pajak berikutnya dan dipertahankan minimal selama 2 tahun (untuk penyertaan modal/aktiva tetap tertentu)."
  },
  {
    "id": 23,
    "subject": "PPh Badan & BUT",
    "question": "Berdasarkan Pasal 5 ayat (2) dan ayat (3) UU PPh mengenai penentuan laba BUT di Indonesia, pembayaran berikut ini yang dibayarkan BUT kepada kantor pusatnya di luar negeri tidak boleh dibebankan sebagai biaya fiskal (non-deductible), kecuali...",
    "options": {
      "A": "Royalti atas penggunaan hak paten milik kantor pusat.",
      "B": "Pembayaran bunga pinjaman yang berkaitan dengan usaha perbankan oleh BUT Bank kepada kantor pusatnya.",
      "C": "Imbalan jasa manajemen yang dibayarkan kepada kantor pusat.",
      "D": "Biaya administrasi kantor pusat yang dialokasikan melebihi batas wajar proporsi peredaran bruto."
    },
    "correct_option": "B",
    "explanation": "Pasal 5 ayat (3) huruf b UU PPh melarang BUT membebankan royalti, imbalan jasa, dan bunga yang dibayarkan kepada kantor pusat, kecuali pembayaran bunga yang berkenaan dengan usaha perbankan."
  },
  {
    "id": 24,
    "subject": "PPh Badan & BUT",
    "question": "PT Nusantara Internasional (WP Badan DN) pada Tahun Pajak 2025 mencatat: penghasilan neto dalam negeri Rp5.000.000.000, laba cabang Negara A Rp2.000.000.000 (pajak dibayar di Negara A Rp500.000.000), dan rugi cabang Negara B (Rp1.000.000.000). Berdasarkan Pasal 24 UU PPh dan KMK 164/KMK.03/2002 (ordinary credit method per-country limitation), berapakah total PPh Pasal 24 yang dapat dikreditkan?",
    "options": {
      "A": "Rp330.000.000",
      "B": "Rp440.000.000",
      "C": "Rp500.000.000",
      "D": "Rp660.000.000"
    },
    "correct_option": "B",
    "explanation": "Rugi luar negeri (Negara B) tidak boleh digabungkan. Total PKP = Rp5M + Rp2M = Rp7M. PPh terutang (22%) = Rp1.540.000.000. Batas maks KPLN Negara A = (Rp2M / Rp7M) x Rp1,54M = Rp440.000.000. Dibanding pajak riil Negara A (Rp500jt), dipilih yang lebih rendah yaitu Rp440.000.000."
  },
  {
    "id": 25,
    "subject": "PPh Badan & BUT",
    "question": "PT Induk Global (WP Badan DN) menerima dividen dari anak perusahaan di luar negeri (non-bursa) sebesar Rp1.000.000.000. Berdasarkan UU Cipta Kerja / UU HPP dan PMK Nomor 18/PMK.03/2021, agar dividen luar negeri tersebut dikecualikan dari objek PPh Badan di Indonesia, berapa minimal persentase dividen yang wajib diinvestasikan di Indonesia dan berapa lama jangka waktu investasinya?",
    "options": {
      "A": "Minimal 30% dari laba setelah pajak; diinvestasikan paling singkat 3 tahun pajak.",
      "B": "Minimal 50% dari dividen; diinvestasikan paling singkat 5 tahun pajak.",
      "C": "Minimal 100% dari dividen; diinvestasikan paling singkat 2 tahun pajak.",
      "D": "Seluruh dividen luar negeri otomatis bebas pajak tanpa syarat investasi."
    },
    "correct_option": "A",
    "explanation": "Untuk dividen dari luar negeri (non-bursa) yang diterima WP Badan DN, pengecualian PPh berlaku apabila diinvestasikan kembali di Indonesia paling sedikit 30% dari laba setelah pajak untuk jangka waktu minimal 3 tahun pajak (sesuai PMK 18/2021)."
  },
  {
    "id": 26,
    "subject": "PPh Badan & BUT",
    "question": "PT Surya PMA memperoleh izin dari Menteri Keuangan untuk menyelenggarakan pembukuan dengan menggunakan Bahasa Inggris dan satuan mata uang Dolar Amerika Serikat (USD). Sesuai ketentuan PMK Nomor 123/PMK.03/2019, kapankah permohonan izin tersebut paling lambat harus diajukan?",
    "options": {
      "A": "Paling lambat 4 bulan setelah tahun buku berakhir bersamaan dengan SPT Tahunan.",
      "B": "Paling lambat 1 bulan sebelum tahun buku berakhir.",
      "C": "Paling lambat 3 bulan sebelum tahun buku yang diselenggarakan dalam USD dimulai.",
      "D": "Tidak perlu mengajukan izin, cukup pemberitahuan tertulis kapan saja."
    },
    "correct_option": "C",
    "explanation": "Bagi WP PMA yang bukan KK/KKS, izin pembukuan Bahasa Inggris dan mata uang USD diajukan paling lambat 3 bulan sebelum tahun buku dimulai (atau 3 bulan sejak tanggal pendirian untuk WP baru)."
  },
  {
    "id": 27,
    "subject": "PPh Badan & BUT",
    "question": "Dua perusahaan afiliasi PT Maju dan PT Jaya berencana melakukan penggabungan usaha (merger) menggunakan nilai buku (pooling of interest) agar bebas pajak atas selisih revaluasi aset. Sesuai PMK Nomor 56/PMK.010/2021, salah satu syarat wajib yang harus dipenuhi agar DJP menyetujui penggunaan nilai buku tersebut adalah...",
    "options": {
      "A": "Lulus pengujian tujuan bisnis (business purpose test) bahwa tujuan utama penggabungan adalah menciptakan sinergi usaha yang kuat, bukan untuk penghindaran pajak.",
      "B": "Kedua perusahaan wajib berstatus Perseroan Terbuka (Tbk.).",
      "C": "Mengakui seluruh kerugian fiskal perusahaan yang menggabungkan diri tanpa batas waktu.",
      "D": "Memiliki utang pajak minimal Rp100 juta yang telah lunas."
    },
    "correct_option": "A",
    "explanation": "Berdasarkan PMK 56/2021, penggunaan nilai buku dalam merger/peleburan/pemekaran wajib mengajukan permohonan dan memenuhi business purpose test (tujuan utama bukan menghindari pajak) serta memenuhi persyaratan administrasi lainnya."
  },
  {
    "id": 28,
    "subject": "PPh Badan & BUT",
    "question": "PT Properti Utama melakukan penilaian kembali (revaluasi) aktiva tetap tanah dan bangunan untuk tujuan perpajakan berdasarkan PMK Nomor 79/PMK.03/2008. Nilai pasar hasil penilaian penilai publik adalah Rp50.000.000.000, sedangkan nilai sisa buku fiskal semula adalah Rp30.000.000.000. Berapakah PPh Final atas selisih lebih revaluasi tersebut?",
    "options": {
      "A": "Rp1.000.000.000",
      "B": "Rp3.000.000.000",
      "C": "Rp2.000.000.000",
      "D": "Rp4.400.000.000"
    },
    "correct_option": "C",
    "explanation": "Selisih lebih penilaian kembali = Rp50.000.000.000 - Rp30.000.000.000 = Rp20.000.000.000. Tarif PPh Final Pasal 19 UU PPh (PMK 79/2008) = 10% x Rp20.000.000.000 = Rp2.000.000.000."
  },
  {
    "id": 29,
    "subject": "PPh Badan & BUT",
    "question": "PT Industri Pionir melakukan penanaman modal baru sebesar Rp600 miliar pada industri pionir yang memenuhi seluruh kriteria fasilitas Tax Holiday (PMK Nomor 130/PMK.010/2020 s.t.d.t.d. PMK 69/2024). Berapakah persentase pengurangan PPh Badan yang diberikan dan berapa lama jangka waktu fasilitasnya untuk investasi Rp500 miliar sampai dengan kurang dari Rp1 triliun?",
    "options": {
      "A": "Pengurangan PPh Badan 50% selama 5 tahun pajak.",
      "B": "Pengurangan PPh Badan 100% selama 5 tahun pajak, dilanjutkan pengurangan 50% selama 2 tahun pajak berikutnya.",
      "C": "Pengurangan PPh Badan 100% selama 10 tahun pajak.",
      "D": "Pengurangan PPh Badan 30% selama 6 tahun pajak."
    },
    "correct_option": "B",
    "explanation": "Sesuai PMK 130/2020, untuk nilai investasi baru Rp500 miliar s.d. < Rp1 triliun diberikan pengurangan PPh Badan sebesar 100% selama 5 tahun pajak (dan masa transisi 50% selama 2 tahun pajak berikutnya)."
  },
  {
    "id": 30,
    "subject": "PPh Badan & BUT",
    "question": "Dalam menghitung besarnya biaya pinjaman yang dapat dibebankan (DER 4:1 PMK 169/2015), manakah komponen berikut yang termasuk dalam pengertian \"biaya pinjaman\" menurut ketentuan tersebut?",
    "options": {
      "A": "Hanya bunga pinjaman bank dalam negeri.",
      "B": "Seluruh kerugian selisih kurs atas piutang dagang valas.",
      "C": "Bunga pinjaman, diskonto/premium, biaya terkait perolehan pinjaman, beban keuangan sewa pembiayaan, imbalan jaminan pengembalian utang, dan selisih kurs atas penyesuaian biaya bunga.",
      "D": "Dividen preferen yang dibagikan kepada pemegang saham induk."
    },
    "correct_option": "C",
    "explanation": "Pasal 1 PMK 169/PMK.010/2015 mendefinisikan biaya pinjaman secara luas meliputi bunga pinjaman, diskonto/premium terkait pinjaman, biaya tambahan perolehan pinjaman, beban keuangan sewa pembiayaan, imbalan jaminan, serta selisih kurs yang berasal dari penyesuaian biaya bunga."
  },
  {
    "id": 31,
    "subject": "PPh Badan & BUT",
    "question": "PT Sentosa PMA memperoleh fasilitas pengurangan penghasilan neto (Tax Allowance sesuai PP 78/2019) berupa tambahan pengurangan penghasilan neto sebesar 30% dari total nilai penanaman modal berupa aktiva tetap berwujud (termasuk tanah). Bagaimana cara pembebanan fasilitas pengurangan penghasilan neto 30% tersebut?",
    "options": {
      "A": "Dibebankan sekaligus 30% pada tahun pertama saat beroperasi komersial.",
      "B": "Dibebankan masing-masing sebesar 5% per tahun selama 6 tahun pajak.",
      "C": "Dibebankan masing-masing sebesar 10% per tahun selama 3 tahun pajak.",
      "D": "Hanya boleh dibebankan sebagai pengurang PPh terutang langsung."
    },
    "correct_option": "B",
    "explanation": "Berdasarkan PP Nomor 78 Tahun 2019, fasilitas investment allowance 30% dari jumlah penanaman modal aktiva tetap berwujud dibebankan sebesar 5% per tahun selama 6 tahun sejak saat mulai berproduksi komersial."
  },
  {
    "id": 32,
    "subject": "PPh Badan & BUT",
    "question": "PT Ekspor Nusantara memiliki aset tetap di luar negeri dan menerima pembayaran imbalan atas jasa manajemen dari anak perusahaan di Singapura dengan pemotongan pajak sebesar 10% di Singapura. Pada Tahun Pajak 2025, PT Ekspor Nusantara mengalami kerugian fiskal di dalam negeri sebesar Rp4.000.000.000 dan laba bersih dari Singapura Rp1.000.000.000. Berapakah PPh Pasal 24 yang dapat dikreditkan pada SPT Tahunan 2025?",
    "options": {
      "A": "Rp0",
      "B": "Rp220.000.000",
      "C": "Rp100.000.000",
      "D": "Rp50.000.000"
    },
    "correct_option": "A",
    "explanation": "Total penghasilan kena pajak gabungan = (-Rp4.000.000.000) + Rp1.000.000.000 = (-Rp3.000.000.000 / Rugi). Karena PPh Badan terutang di Indonesia adalah Rp0, batas maksimum KPLN PPh Pasal 24 yang dapat dikreditkan adalah Rp0."
  },
  {
    "id": 33,
    "subject": "PPh Badan & BUT",
    "question": "Dalam menghitung penghasilan neto fiskal PT Global Tech, terdapat beban penyisihan penurunan nilai aset (impairment loss) atas goodwill sebesar Rp2.000.000.000 dan beban royalti ke perusahaan induk tanpa dokumen TP maupun bukti eksistensi/manfaat ekonomi sebesar Rp1.500.000.000. Berapakah koreksi fiskal positif yang dilakukan?",
    "options": {
      "A": "Rp1.500.000.000",
      "B": "Rp3.500.000.000",
      "C": "Rp2.000.000.000",
      "D": "Rp0"
    },
    "correct_option": "B",
    "explanation": "Beban penurunan nilai (impairment loss) tidak diakui secara fiskal sampai aset benar-benar dilepas/rusak (koreksi positif Rp2M). Pembayaran royalti afiliasi yang tidak dapat dibuktikan eksistensi dan manfaat ekonominya tidak dapat dibebankan (koreksi positif Rp1,5M). Total = Rp3.500.000.000."
  },
  {
    "id": 34,
    "subject": "PPh Badan & BUT",
    "question": "PT Multinasional Tbk. mencatatkan 42% saham disetornya di Bursa Efek Indonesia, dimiliki oleh paling sedikit 300 pihak (masing-masing kurang dari 5%), selama minimal 183 hari kalender dalam 1 tahun pajak. Atas PKP sebesar Rp20.000.000.000, berapakah PPh Badan terutangnya sesuai PP Nomor 30 Tahun 2020?",
    "options": {
      "A": "Rp4.400.000.000",
      "B": "Rp3.800.000.000",
      "C": "Rp3.400.000.000",
      "D": "Rp4.000.000.000"
    },
    "correct_option": "B",
    "explanation": "Memenuhi seluruh syarat Pasal 17 ayat (2b) UU PPh dan PP 30/2020 sehingga berhak tarif 3% lebih rendah dari tarif umum (22% - 3% = 19%). PPh Badan = 19% x Rp20.000.000.000 = Rp3.800.000.000."
  },
  {
    "id": 35,
    "subject": "PPh Badan & BUT",
    "question": "Dalam rangka rekonsiliasi fiskal, PT Nusantara membayar biaya bunga sebesar Rp800.000.000 dan mencatat penghasilan bunga deposito yang dikenai PPh Final sebesar Rp200.000.000. Berdasarkan SE-46/PJ.4/1995 (jika rata-rata saldo pinjaman lebih besar atau sama dengan rata-rata deposito), bagaimanakah perlakuan fiskal atas biaya bunga pinjaman yang sebanding dengan deposito tersebut?",
    "options": {
      "A": "Seluruh biaya bunga Rp800.000.000 boleh dibebankan karena deposito sudah dikenai pajak final.",
      "B": "Bagian biaya bunga sebesar perkalian tingkat bunga pinjaman dengan rata-rata saldo deposito yang ditempatkan tidak boleh dibebankan secara fiskal (non-deductible), kecuali memenuhi pengecualian tertentu.",
      "C": "Penghasilan bunga deposito dikoreksi positif sebagai penambah laba fiskal.",
      "D": "Biaya bunga pinjaman dikoreksi negatif seluruhnya."
    },
    "correct_option": "B",
    "explanation": "Sesuai SE-46/PJ.4/1995, biaya bunga atas pinjaman yang dananya ditempatkan sebagai deposito berjangka/tabungan (penghasilan final) tidak boleh dikurangkan dari penghasilan bruto sebesar bagian yang sebanding dengan deposito tersebut."
  },
  {
    "id": 36,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Karya Indo membayar premi asuransi sebesar Rp400.000.000 secara langsung kepada Zurich Insurance di Swiss (tanpa Form DGT). Pada saat yang sama, perusahaan asuransi nasional PT Asuransi Jaya membayar premi reasuransi sebesar Rp400.000.000 kepada perusahaan reasuransi di Jerman (tanpa Form DGT). Sesuai KMK Nomor 624/KMK.04/1994, berapakah total PPh Pasal 26 yang wajib dipotong atas kedua transaksi tersebut?",
    "options": {
      "A": "Rp48.000.000",
      "B": "Rp40.000.000",
      "C": "Rp80.000.000",
      "D": "Rp160.000.000"
    },
    "correct_option": "A",
    "explanation": "Perkiraan penghasilan neto (PPN/deemed profit) premi asuransi langsung oleh tertanggung = 50% -> PPh 26 = 20% x 50% x Rp400jt = Rp40jt. Premi reasuransi = 10% -> PPh 26 = 20% x 10% x Rp400jt = Rp8jt. Total PPh 26 = Rp48.000.000."
  },
  {
    "id": 37,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "Omega Ltd. (WPLN berkedudukan di negara yang tidak memiliki P3B dengan Indonesia) menjual 25% saham PT Indonesia Tbk. (non-bursa, transaksi terjadi di luar bursa) dengan harga jual Rp20.000.000.000 kepada investor dalam negeri. Sesuai KMK Nomor 434/KMK.04/1999, berapakah PPh Pasal 26 yang wajib dipotong oleh pembeli?",
    "options": {
      "A": "Rp4.000.000.000",
      "B": "Rp1.000.000.000",
      "C": "Rp2.000.000.000",
      "D": "Rp20.000.000"
    },
    "correct_option": "B",
    "explanation": "Berdasarkan KMK 434/1999, penghasilan dari penjualan saham perseroan dalam negeri (non-bursa) oleh WPLN dikenai PPh Pasal 26 = 20% x 25% x Harga Jual = tarif efektif 5% x Rp20.000.000.000 = Rp1.000.000.000."
  },
  {
    "id": 38,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "Sebuah perusahaan pelayaran luar negeri (tidak memiliki P3B atau tidak menyerahkan Form DGT) mengangkut muatan ekspor dari Pelabuhan Tanjung Priok ke Rotterdam dengan nilai kontrak angkut sebesar Rp2.000.000.000. Berdasarkan KMK Nomor 417/KMK.04/1996, berapakah PPh Pasal 15 Final yang terutang?",
    "options": {
      "A": "Rp24.000.000",
      "B": "Rp36.000.000",
      "C": "Rp52.800.000",
      "D": "Rp60.000.000"
    },
    "correct_option": "C",
    "explanation": "Tarif efektif PPh Pasal 15 Final untuk perusahaan pelayaran dan penerbangan luar negeri (KMK 417/1996) adalah 2,64% dari peredaran bruto: 2,64% x Rp2.000.000.000 = Rp52.800.000 (sedangkan pelayaran dalam negeri 1,2%)."
  },
  {
    "id": 39,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "Mr. Smith (ekspatriat, subjek pajak dalam negeri, status K/0) memiliki kontrak kerja di PT Global Indonesia selama 10 bulan (Jan–Okt 2026) dan langsung meninggalkan Indonesia untuk selamanya pada 31 Oktober 2026. Gaji bruto Rp50.000.000/bulan. Bagaimanakah cara penghitungan PPh Pasal 21 pada Masa Pajak Oktober 2026 sesuai PMK 168/2023?",
    "options": {
      "A": "Penghasilan neto 10 bulan disetahunkan (x 12/10), dikurangi PTKP K/0 setahun, dihitung PPh setahun, lalu dikalikan 10/12 dan dikurangi PPh 21 yang sudah dipotong Jan–Sep.",
      "B": "Menggunakan tarif PPh Pasal 26 sebesar 20% atas penghasilan Oktober.",
      "C": "Penghasilan neto 10 bulan langsung dikurangi PTKP K/0 tanpa disetahunkan.",
      "D": "Dihitung menggunakan Tarif Efektif Bulanan (TER) Masa Oktober."
    },
    "correct_option": "A",
    "explanation": "Karena Mr. Smith meninggalkan Indonesia untuk selamanya (kehilangan kewajiban pajak subjektif), penghasilan neto bagian tahun pajak wajib disetahunkan (x 12/10), kemudian PPh terutang dikalikan kembali dengan 10/12."
  },
  {
    "id": 40,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Indo Karya menandatangani kontrak pembayaran lisensi merek dagang dengan brand luar negeri sebesar USD 100.000 bersifat \"net of tax\" (PPh Pasal 26 ditanggung PT Indo Karya). Apabila P3B berlaku dengan tarif royalti 10% (Form DGT lengkap) dan Kurs KMK adalah Rp16.000/USD, berapakah PPh Pasal 26 terutang dengan metode gross-up?",
    "options": {
      "A": "Rp177.777.778",
      "B": "Rp160.000.000",
      "C": "Rp200.000.000",
      "D": "Rp400.000.000"
    },
    "correct_option": "A",
    "explanation": "Nilai bersih = USD 100.000 x Rp16.000 = Rp1.600.000.000. Gross-up DPP = Rp1.600.000.000 / (1 - 10%) = Rp1.777.777.778. PPh Pasal 26 = 10% x Rp1.777.777.778 = Rp177.777.778."
  },
  {
    "id": 41,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Impor Mandiri (memiliki API) mengimpor barang konsumsi tertentu kategori sangat mewah (termasuk lampiran I PMK 34/2017 s.t.d.t.d. PMK 41/2022) dengan Nilai Impor Rp500.000.000. Berapakah PPh Pasal 22 Impor yang harus dibayar?",
    "options": {
      "A": "Rp12.500.000",
      "B": "Rp37.500.000",
      "C": "Rp75.000.000",
      "D": "Rp50.000.000"
    },
    "correct_option": "D",
    "explanation": "Tarif PPh Pasal 22 Impor barang tertentu yang tercantum dalam Lampiran I PMK 34/2017 s.t.d.t.d. PMK 41/2022 adalah 10% (baik pemegang API maupun non-API). PPh 22 = 10% x Rp500.000.000 = Rp50.000.000."
  },
  {
    "id": 42,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "Kantor Perwakilan Dagang Asing (KPDA / Representative Office) yang berasal dari negara mitra P3B menjual produk kantor pusat melalui impor langsung ke Indonesia sebesar Rp10.000.000.000. Berdasarkan KMK Nomor 634/KMK.04/1994, berapakah tarif efektif PPh Pasal 15 Final atas penghasilan neto khusus KPDA (sebelum memperhatikan P3B)?",
    "options": {
      "A": "1,5% dari nilai impor.",
      "B": "1,2% dari peredaran bruto.",
      "C": "2,64% dari peredaran bruto.",
      "D": "0,44% dari nilai ekspor bruto."
    },
    "correct_option": "D",
    "explanation": "Penghasilan neto khusus KPDA ditetapkan sebesar 1% dari nilai ekspor bruto, dikenai tarif PPh Badan (efektif 0,44% pada era tarif lama, atau mengikuti ketentuan PPh Pasal 15 / KMK 634/1994 jo. SE-2/PJ.03/2008)."
  },
  {
    "id": 43,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Indo Energi membayar jasa pengeboran lepas pantai (offshore drilling) senilai Rp5.000.000.000 kepada perusahaan luar negeri yang tidak memiliki BUT di Indonesia dan berdomisili di negara non-P3B. Apabila pembayaran terutang pada tanggal 10 Juni 2026 dan dibayarkan pada tanggal 25 Juni 2026, kapankah saat terutang dan batas waktu penyetoran PPh Pasal 26?",
    "options": {
      "A": "Terutang saat pembayaran (25 Juni 2026); disetor paling lambat 15 Juli 2026.",
      "B": "Terutang pada akhir tahun buku 31 Desember 2026.",
      "C": "Terutang pada mana yang lebih dahulu terjadi (10 Juni 2026 saat jatuh tempo/dibebankan); disetor paling lambat tanggal 10 Juli 2026 (atau tanggal 15 bulan berikutnya sesuai PMK 81/2024).",
      "D": "Terutang saat pekerjaan selesai; disetor paling lambat akhir bulan berikutnya."
    },
    "correct_option": "C",
    "explanation": "Berdasarkan Pasal 26 UU PPh dan PP 94/2010, PPh Pasal 26 terutang pada akhir bulan dilakukannya pembayaran, disediakan untuk dibayar, atau jatuh tempo pembayaran (mana yang lebih dahulu terjadi). Penyetoran paling lambat tanggal 10 bulan berikutnya (atau tanggal 15 bulan berikutnya pasca harmonisasi Coretax PMK 81/2024)."
  },
  {
    "id": 44,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Logistik Global menyewa pesawat udara kargo beserta awaknya (wet lease) dari maskapai penerbangan dalam negeri dengan nilai sewa Rp1.000.000.000 (belum termasuk PPN). Manakah perlakuan PPh pemotongan yang tepat sesuai ketentuan yang berlaku?",
    "options": {
      "A": "Dipotong PPh Pasal 23 sebesar 2% (Rp20.000.000).",
      "B": "Dipotong PPh Pasal 15 Tidak Final sebesar 1,8% (Rp18.000.000).",
      "C": "Dipotong PPh Pasal 4 ayat (2) Final sebesar 10% (Rp100.000.000).",
      "D": "Dipotong PPh Pasal 26 sebesar 20% (Rp200.000.000)."
    },
    "correct_option": "B",
    "explanation": "Sesuai KMK 475/KMK.04/1996, penghasilan perusahaan penerbangan dalam negeri berdasarkan perjanjian carter (sewa pesawat beserta awak) dikenai PPh Pasal 15 Tidak Final dengan tarif efektif 1,8% (30% x 6%)."
  },
  {
    "id": 45,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Nusantara membayar bunga obligasi sebesar Rp300.000.000 kepada sebuah Dana Pensiun asing (bukan WP LN yang mendirikan BUT di Indonesia) dengan negara domisili tanpa P3B. Berdasarkan PP Nomor 9 Tahun 2021, berapakah tarif PPh Pasal 26 Final atas bunga obligasi yang diterima oleh Wajib Pajak Luar Negeri (non-BUT)?",
    "options": {
      "A": "5%",
      "B": "20%",
      "C": "15%",
      "D": "10%"
    },
    "correct_option": "D",
    "explanation": "Melalui PP Nomor 9 Tahun 2021 (penyesuaian Pasal 26 ayat (1) UU PPh untuk bunga obligasi), tarif PPh Pasal 26 atas bunga obligasi yang diterima WPLN selain BUT diturunkan menjadi 10% (atau tarif P3B jika lebih rendah)."
  },
  {
    "id": 46,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Digital Nusantara (WP Badan DN) membeli perangkat lunak standar (shrink-wrapped software / commercial product) dari distributor di AS untuk dipakai sendiri dalam operasional kantor tanpa diberikan hak untuk menggandakan atau memodifikasi kode sumber. Dalam perspektif P3B OECD Model, pembayaran tersebut diklasifikasikan sebagai...",
    "options": {
      "A": "Royalti (Pasal 12) yang wajib dipotong PPh Pasal 26.",
      "B": "Dividen terselubung (Pasal 10).",
      "C": "Penghasilan dari harta tak bergerak (Pasal 6).",
      "D": "Laba usaha (Business Profits / Pasal 7) sehingga hanya dipajaki di Indonesia jika penyedia memiliki BUT di Indonesia."
    },
    "correct_option": "D",
    "explanation": "Berdasarkan OECD Commentary Pasal 12, pembelian hak guna perangkat lunak standar untuk pemakaian internal tanpa transfer hak cipta komersial dikategorikan sebagai Business Profits (Pasal 7), bukan Royalti."
  },
  {
    "id": 47,
    "subject": "PPh Pot/Put Lanjutan",
    "question": "PT Karya Maju membayar komisi penjualan ekspor kepada agen independen di luar negeri yang seluruh aktivitas pemasarannya dilakukan di luar Indonesia. Namun, pada saat pelaporan SPT Masa PPh Unifikasi, PT Karya Maju tidak menerima Form DGT dari agen tersebut. Berapakah kewajiban pemotongan PPh Pasal 26?",
    "options": {
      "A": "0% karena jasa dilakukan seluruhnya di luar negeri.",
      "B": "10% tarif umum P3B.",
      "C": "2% sesuai tarif jasa PPh Pasal 23.",
      "D": "20% dari penghasilan bruto (karena tanpa Form DGT tidak dapat memanfaatkan Pasal 7 P3B)."
    },
    "correct_option": "D",
    "explanation": "Menurut Pasal 26 ayat (1) UU PPh, imbalan sehubungan dengan jasa, pekerjaan, dan kegiatan yang dibayarkan oleh subjek pajak dalam negeri kepada WPLN dipotong PPh 26 sebesar 20%, kecuali WPLN menyerahkan SKD/Form DGT sah untuk menerapkan ketentuan P3B."
  },
  {
    "id": 48,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "Pada Tahun Pajak 2025, PT Akura memiliki laba komersial sebelum pajak Rp5.000.000.000. Terdapat beda tetap (permanent difference) berupa beban sanksi pajak Rp200.000.000 dan beda temporer berupa penyusutan fiskal yang lebih besar Rp500.000.000 dari penyusutan komersial. Dengan tarif PPh Badan 22%, berapakah Liabilitas Pajak Tangguhan (Deferred Tax Liability) yang muncul untuk tahun 2025 sesuai PSAK 46 (PSAK 212)?",
    "options": {
      "A": "Rp44.000.000",
      "B": "Rp154.000.000",
      "C": "Rp110.000.000",
      "D": "Rp0"
    },
    "correct_option": "C",
    "explanation": "Hanya beda temporer yang menimbulkan pajak tangguhan. Penyusutan fiskal lebih besar Rp500jt membuat nilai buku fiskal aset lebih rendah dari nilai buku komersial (beda temporer kena pajak). DTL = 22% x Rp500.000.000 = Rp110.000.000."
  },
  {
    "id": 49,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Sejahtera mencatat beban garansi produk (estimasi kewajiban garansi) sebesar Rp300.000.000 secara akuntansi komersial, sedangkan secara fiskal baru boleh dibebankan saat klaim benar-benar terjadi. Apabila tarif PPh Badan 22% dan perusahaan meyakini laba fiskal masa depan memadai, jurnal pajak tangguhan yang dicatat sesuai PSAK 46 adalah...",
    "options": {
      "A": "Debit Beban Pajak Tangguhan Rp66.000.000; Kredit Liabilitas Pajak Tangguhan Rp66.000.000.",
      "B": "Debit Aset Pajak Tangguhan Rp66.000.000; Kredit Pendapatan (Manfaat) Pajak Tangguhan Rp66.000.000.",
      "C": "Debit Beban Pajak Kini Rp66.000.000; Kredit Utang PPh Badan Rp66.000.000.",
      "D": "Tidak ada jurnal pajak tangguhan karena merupakan beda tetap."
    },
    "correct_option": "B",
    "explanation": "Estimasi beban garansi menimbulkan koreksi positif saat ini dan akan menjadi pengurang pajak di masa depan (beda temporer dapat dikurangkan). DTA = 22% x Rp300.000.000 = Rp66.000.000 -> Debit Aset Pajak Tangguhan, Kredit Manfaat Pajak Tangguhan."
  },
  {
    "id": 50,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Nusantara menyewa mesin produksi melalui skema Sewa Guna Usaha dengan Hak Opsi (Finance Lease sesuai KMK 1169/KMK.01/1991). Bagaimanakah perlakuan akuntansi fiskal bagi pihak penyewa (lessee) selama masa sewa berlangsung?",
    "options": {
      "A": "Membebankan penyusutan aset tetap mesin dan beban bunga sewa.",
      "B": "Mengkapitalisasi aset dan melakukan koreksi fiskal negatif sebesar nilai kontrak.",
      "C": "Hanya boleh membebankan beban bunga tanpa membebankan pokok maupun penyusutan.",
      "D": "Membebankan seluruh angsuran sewa yang dibayarkan (pokok + bunga) sebagai biaya fiskal, dan tidak boleh menyusutkan aset tersebut selama masa sewa."
    },
    "correct_option": "D",
    "explanation": "Menurut KMK 1169/1991, untuk SGU dengan hak opsi, lessee tidak boleh menyusutkan barang modal selama masa sewa dan seluruh pembayaran sewa (pokok ditambah bunga) merupakan biaya yang dapat dikurangkan dari penghasilan bruto."
  },
  {
    "id": 51,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Karya Jaya mencatat rugi fiskal pada Tahun Pajak 2025 sebesar Rp1.000.000.000 yang diyakini kuat dapat dikompensasikan terhadap laba fiskal pada tahun 2026–2027. Bagaimanakah pengakuan pajak tangguhan atas kompensasi rugi fiskal tersebut menurut PSAK 46?",
    "options": {
      "A": "Diakui sebagai Liabilitas Pajak Tangguhan sebesar Rp220.000.000.",
      "B": "Diakui sebagai Aset Pajak Tangguhan sebesar Rp220.000.000 (Debit Aset Pajak Tangguhan, Kredit Manfaat Pajak Tangguhan).",
      "C": "Tidak boleh diakui dalam laporan posisi keuangan sampai rugi benar-benar terkompensasi.",
      "D": "Diakui langsung ke ekuitas (Penghasilan Komprehensif Lain)."
    },
    "correct_option": "B",
    "explanation": "Sesuai PSAK 46, rugi fiskal yang belum dikompensasi diakui sebagai Aset Pajak Tangguhan (DTA) sepanjang besar kemungkinan (probable) laba fiskal masa depan memadai: 22% x Rp1.000.000.000 = Rp220.000.000."
  },
  {
    "id": 52,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Global Indo memiliki utang usaha sebesar USD 100.000 pada tanggal 1 Desember 2025 saat kurs Rp15.800/USD. Pada tanggal 31 Desember 2025, kurs tengah BI adalah Rp16.000/USD dan kurs KMK adalah Rp15.950/USD. Berdasarkan Pasal 6 ayat (1) huruf e UU PPh dan PP 94/2010, kerugian selisih kurs akhir tahun akibat penjabaran saldo moneter valas yang dicatat sesuai SAK secara konsisten...",
    "options": {
      "A": "Dapat diakui sebagai pengurang penghasilan bruto secara fiskal (tanpa koreksi) sepanjang sistem pembukuan dilakukan secara taat asas sesuai SAK.",
      "B": "Wajib dikoreksi fiskal positif seluruhnya karena belum direalisasi.",
      "C": "Wajib dihitung ulang menggunakan kurs KMK akhir tahun.",
      "D": "Dikenakan PPh Final sebesar 10%."
    },
    "correct_option": "A",
    "explanation": "Pasal 6 ayat (1) huruf e UU PPh dan PP 94/2010 mengakui keuntungan/kerugian selisih kurs mata uang asing (termasuk unrealized) yang dibebankan secara taat asas berdasarkan sistem pembukuan sesuai Standar Akuntansi Keuangan (kurs tengah BI)."
  },
  {
    "id": 53,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "Dalam laporan laba rugi PT Mandiri Tahun 2025, terdapat Beban Pajak Kini sebesar Rp1.200.000.000 dan Manfaat (Penghasilan) Pajak Tangguhan sebesar Rp150.000.000. Berapakah total Beban Pajak Penghasilan neto yang disajikan pada laporan laba rugi?",
    "options": {
      "A": "Rp1.350.000.000",
      "B": "Rp1.050.000.000",
      "C": "Rp1.200.000.000",
      "D": "Rp150.000.000"
    },
    "correct_option": "B",
    "explanation": "Total Beban Pajak Penghasilan = Beban Pajak Kini (Rp1.200.000.000) - Manfaat Pajak Tangguhan (Rp150.000.000) = Rp1.050.000.000."
  },
  {
    "id": 54,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Induk memiliki 30% saham PT Asosiasi dan menggunakan metode ekuitas (equity method) dalam laporan keuangan komersial sehingga mencatat bagian laba bersih entitas asosiasi sebesar Rp900.000.000. Pada tahun yang sama, PT Asosiasi tidak membagikan dividen. Bagaimanakah perlakuan fiskal atas pendapatan bagian laba asosiasi Rp900.000.000 tersebut?",
    "options": {
      "A": "Dilakukan koreksi fiskal negatif sebesar Rp900.000.000 karena bukan realisasi penghasilan dividen bagi pajak.",
      "B": "Merupakan objek PPh Badan 22%.",
      "C": "Dipotong PPh Pasal 23 sebesar 15%.",
      "D": "Menimbulkan Liabilitas Pajak Tangguhan sebesar Rp198.000.000."
    },
    "correct_option": "A",
    "explanation": "Menurut akuntansi pajak, laba bersih yang dicatat berdasarkan metode ekuitas belum merupakan objek pajak (dan dividen dalam negeri bagi WP Badan pun kini bukan objek pajak). Oleh karena itu dilakukan koreksi fiskal negatif sebesar Rp900.000.000."
  },
  {
    "id": 55,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Revaluasi Jaya melakukan revaluasi aset tetap bangunan yang menghasilkan surplus revaluasi komersial dicatat di Penghasilan Komprehensif Lain (OCI). Di sisi lain, pajak final revaluasi 10% telah dibayar lunas. Apabila nilai tercatat akuntansi tetap sama dengan dasar pengenaan pajak (setelah disetujui DJP), bagaimanakah penyajian beban PPh Final revaluasi 10% tersebut menurut SAK?",
    "options": {
      "A": "Dicatat sebagai Utang PPh Pasal 29.",
      "B": "Dicatat sebagai aset tak berwujud yang diamortisasi 8 tahun.",
      "C": "Dicatat mengurangi surplus revaluasi di ekuitas (OCI) karena berasal dari transaksi yang diakui di OCI.",
      "D": "Dikreditkan ke saldo Laba Ditahan tahun lalu."
    },
    "correct_option": "C",
    "explanation": "Sesuai prinsip matching/PSAK 46, pajak penghasilan atas pos yang diakui di luar laba rugi (seperti surplus revaluasi di Penghasilan Komprehensif Lain/OCI) harus diakui pula di dalam OCI."
  },
  {
    "id": 56,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "Dalam penggabungan usaha (akuisisi) yang dicatat dengan metode akuisisi (purchase method) secara komersial muncul Goodwill sebesar Rp4.000.000.000. Bagaimanakah perlakuan fiskal atas amortisasi atau penurunan nilai goodwill tersebut?",
    "options": {
      "A": "Tidak dapat diamortisasi maupun dikurangkan sebagai beban fiskal pada metode nilai buku maupun pembelian saham.",
      "B": "Diamortisasi selama 20 tahun secara garis lurus.",
      "C": "Diamortisasi Kelompok 1 selama 4 tahun.",
      "D": "Dikenakan PPh Final sebesar 2,5%."
    },
    "correct_option": "A",
    "explanation": "Secara fiskal, goodwill yang muncul dari kombinasi bisnis (akuisisi saham/nilai buku) bukan merupakan harta tak berwujud yang mempunyai harga perolehan terpisah untuk diamortisasi sebagai biaya fiskal."
  },
  {
    "id": 57,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Konstruksi Maju (memiliki SBU kualifikasi besar) membukukan pendapatan proyek konstruksi gedung menggunakan metode persentase penyelesaian (PSAK 72 / PSAK 115) sebesar Rp10.000.000.000 dan beban proyek Rp7.500.000.000. Karena seluruh penghasilan usaha jasa konstruksi dikenai PPh Final PP 9/2022, bagaimanakah rekonsiliasi fiskal atas laba bruto konstruksi Rp2.500.000.000 tersebut?",
    "options": {
      "A": "Laba bruto Rp2.500.000.000 tetap masuk PKP tarif 22%.",
      "B": "Hanya pendapatan Rp10M yang dikoreksi negatif tanpa mengoreksi beban.",
      "C": "Hanya beban Rp7,5M yang dikoreksi positif.",
      "D": "Seluruh pendapatan Rp10M dikoreksi negatif dan seluruh beban Rp7,5M dikoreksi positif (pengaruh neto koreksi negatif Rp2.500.000.000)."
    },
    "correct_option": "D",
    "explanation": "Penghasilan yang telah dikenai PPh Final harus dikeluarkan dari perhitungan PKP beserta seluruh biaya yang dikeluarkan untuk mendapatkan penghasilan final tersebut (Pasal 4 ayat (2) UU PPh jo. PP 94/2010)."
  },
  {
    "id": 58,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "PT Elektronik menjual persediaan barang dagang yang dicatat menggunakan cadangan penurunan nilai persediaan (Lower of Cost or NRV) sebesar Rp120.000.000. Dalam jurnal rekonsiliasi fiskal, cadangan penurunan nilai persediaan tersebut diperlakukan sebagai...",
    "options": {
      "A": "Beda tetap yang dikoreksi positif.",
      "B": "Beda temporer yang dikoreksi negatif saat pembentukan cadangan.",
      "C": "Beda temporer yang dikoreksi positif saat pembentukan cadangan (menimbulkan DTA).",
      "D": "Diakui penuh secara fiskal tanpa koreksi."
    },
    "correct_option": "C",
    "explanation": "Secara fiskal persediaan dinilai berdasarkan harga perolehan (Pasal 10 ayat (6) UU PPh). Pembentukan cadangan penurunan nilai NRV dikoreksi positif saat ini dan akan terbalik saat barang benar-benar terjual/dimusnahkan (beda temporer / DTA)."
  },
  {
    "id": 59,
    "subject": "Akuntansi Perpajakan Lanjutan",
    "question": "Apabila pada suatu tahun pajak, tarif PPh Badan diturunkan secara resmi oleh undang-undang dari 22% menjadi 20% yang berlaku mulai tahun depan, tarif manakah yang wajib digunakan perusahaan untuk mengukur saldo Aset dan Liabilitas Pajak Tangguhan pada akhir tahun ini menurut PSAK 46?",
    "options": {
      "A": "Tarif lama 22% karena masih berlaku pada tanggal pelaporan.",
      "B": "Tarif rata-rata tertimbang 21%.",
      "C": "Tarif pajak yang secara substantif telah berlaku (20%) yang diharapkan berlaku saat aset direalisasikan atau liabilitas diselesaikan.",
      "D": "Tarif efektif perusahaan tahun sebelumnya."
    },
    "correct_option": "C",
    "explanation": "PSAK 46 mewajibkan pengukuran Aset dan Liabilitas Pajak Tangguhan menggunakan tarif pajak yang telah berlaku atau secara substantif telah berlaku pada tanggal pelaporan yang diperkirakan akan berlaku pada periode pemulihan beda temporer."
  },
  {
    "id": 60,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Digital Global (PKP) memanfaatkan hak paten (BKP Tidak Berwujud) dari luar Daerah Pabean milik perusahaan di Eropa dengan nilai kontrak Rp500.000.000 (non-barang mewah). Sesuai PMK Nomor 131 Tahun 2024 tentang tarif PPN 12% dengan DPP Nilai Lain, berapakah PPN JLN/BKPTB yang wajib disetor sendiri oleh PT Digital Global menggunakan SSP?",
    "options": {
      "A": "Rp60.000.000",
      "B": "Rp45.833.333",
      "C": "Rp50.000.000",
      "D": "Rp55.000.000"
    },
    "correct_option": "D",
    "explanation": "DPP Nilai Lain = (11/12) x Rp500.000.000 = Rp458.333.333. PPN terutang = 12% x Rp458.333.333 = Rp55.000.000 (tarif efektif 11%)."
  },
  {
    "id": 61,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Multi Usaha (PKP) melakukan penyerahan BKP yang terutang PPN sebesar Rp8.000.000.000 dan penyerahan BKP yang mendapat fasilitas Dibebaskan dari PPN sebesar Rp2.000.000.000 dalam satu tahun buku. Atas pembelian truk distribusi yang digunakan bersama untuk kedua penyerahan tersebut, PPN Masukan yang dibayar adalah Rp200.000.000. Sesuai Pasal 9 ayat (6) UU PPN dan PMK 78/2010 s.t.d.t.d. PMK 135/2014, berapakah Pajak Masukan yang dapat dikreditkan pada akhir tahun buku?",
    "options": {
      "A": "Rp200.000.000",
      "B": "Rp40.000.000",
      "C": "Rp160.000.000",
      "D": "Rp0"
    },
    "correct_option": "C",
    "explanation": "Proporsi penyerahan terutang PPN (yang PM-nya dapat dikreditkan) = Rp8M / (Rp8M + Rp2M) = 80%. Pajak Masukan yang dapat dikreditkan = 80% x Rp200.000.000 = Rp160.000.000."
  },
  {
    "id": 62,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "Berdasarkan ketentuan PMK Nomor 71/PMK.03/2022, PT Mandiri (PKP) memanfaatkan jasa pengiriman barang internasional (freight forwarding) dengan tagihan berupa biaya pengangkutan yang mencantumkan biaya transportasi yang dibayar di muka sebesar Rp100.000.000 (bukan reimbursement asli atas nama penerima). Dengan skema PPN Besaran Tertentu freight forwarding sebesar 1,1% dari nilai tagihan, berapakah PPN yang dipungut?",
    "options": {
      "A": "Rp12.000.000",
      "B": "Rp11.000.000",
      "C": "Rp1.100.000",
      "D": "Rp2.200.000"
    },
    "correct_option": "C",
    "explanation": "Sesuai PMK 71/PMK.03/2022, besaran tertentu PPN jasa pengurusan transportasi (freight forwarding) yang di dalam tagihannya terdapat biaya transportasi adalah 10% dari tarif PPN (10% x 11% = 1,1%) dikalikan nilai tagihan = Rp1.100.000."
  },
  {
    "id": 63,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Kawasan Berikat Indonesia (pengusaha di Kawasan Berikat) mengimpor bahan baku dari luar negeri untuk diolah menjadi produk ekspor. Bagaimanakah perlakuan PPN dan Bea Masuk atas pemasukan bahan baku tersebut ke Kawasan Berikat?",
    "options": {
      "A": "Dibebaskan dari PPN sehingga Pajak Masukan tidak dapat dikreditkan.",
      "B": "Wajib dibayar di muka lalu direstitusi setiap bulan.",
      "C": "Dikenai tarif PPN 0% dengan penerbitan Faktur Pajak 01.",
      "D": "Mendapat fasilitas PPN Tidak Dipungut dan Penangguhan Bea Masuk."
    },
    "correct_option": "D",
    "explanation": "Pemasukan barang impor untuk diolah di Kawasan Berikat diberikan fasilitas Penangguhan Bea Masuk dan PPN Tidak Dipungut (kode Faktur Pajak 07 untuk penyerahan dalam negeri ke Kawasan Berikat)."
  },
  {
    "id": 64,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "Perusahaan asing penyedia layanan streaming digital (PMSE) yang telah ditunjuk oleh Menteri Keuangan sebagai Pemungut PPN PMSE wajib memungut, menyetor, dan melaporkan PPN atas layanan yang dijual kepada konsumen di Indonesia. Kapankah batas waktu penyetoran PPN PMSE yang dipungut setiap bulannya?",
    "options": {
      "A": "Paling lambat akhir bulan berikutnya setelah Masa Pajak berakhir.",
      "B": "Paling lambat tanggal 15 bulan berikutnya.",
      "C": "Paling lambat tanggal 10 bulan berikutnya.",
      "D": "Paling lambat 20 hari setelah akhir kuartal (triwulan)."
    },
    "correct_option": "A",
    "explanation": "Berdasarkan PMK 60/PMK.03/2022, Pemungut PPN PMSE wajib menyetorkan PPN yang dipungut paling lambat akhir bulan berikutnya setelah Masa Pajak berakhir dan melaporkan SPT Masa secara triwulanan."
  },
  {
    "id": 65,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Global Manufaktur (PKP Berisiko Rendah sesuai Pasal 9 ayat (4c) UU PPN) melaporkan SPT Masa PPN Lebih Bayar akibat transaksi ekspor BKP sebesar Rp8.000.000.000. Berapa lama jangka waktu paling lambat penerbitan Surat Keputusan Pengembalian Pendahuluan Kelebihan Pajak (SKPPKP) bagi PKP Berisiko Rendah tersebut?",
    "options": {
      "A": "1 bulan sejak permohonan diterima lengkap.",
      "B": "15 hari kerja sejak permohonan diterima lengkap.",
      "C": "3 bulan sejak permohonan diterima lengkap.",
      "D": "12 bulan sejak permohonan diterima lengkap."
    },
    "correct_option": "A",
    "explanation": "Sesuai Pasal 9 ayat (4c) dan Pasal 17C/PMK 39/2018 s.t.d.t.d. PMK 209/2021, pengembalian pendahuluan kelebihan PPN bagi PKP Berisiko Rendah diterbitkan paling lama 1 bulan sejak permohonan diterima lengkap."
  },
  {
    "id": 66,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "Dalam transaksi ekspor Jasa Kena Pajak (JKP) yang mendapat tarif PPN 0% sesuai PMK Nomor 32/PMK.010/2019, manakah syarat formal utama yang wajib dipenuhi agar penyerahan tersebut sah sebagai ekspor JKP?",
    "options": {
      "A": "Pembayaran wajib dilakukan dalam mata uang Rupiah.",
      "B": "Nilai kontrak minimal USD 100.000.",
      "C": "Didasarkan pada perikatan atau dokumen tertulis yang jelas antara PKP dan penerima JKP di luar Daerah Pabean serta pembayaran diterima melalui bank di dalam/luar negeri.",
      "D": "Penerima jasa di luar negeri wajib memiliki NPWP Indonesia."
    },
    "correct_option": "C",
    "explanation": "PMK 32/2019 mensyaratkan adanya perikatan/dokumen tertulis yang mencantumkan jenis jasa, rincian kegiatan, dan nilai penyerahan serta bukti pembayaran yang sah dari penerima JKP di luar Daerah Pabean."
  },
  {
    "id": 67,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Sentosa (PKP) melakukan penyerahan BKP yang tergolong barang mewah dan dikenai PPnBM dengan harga jual Rp1.000.000.000 pada Februari 2026. Sesuai ketentuan PMK Nomor 131 Tahun 2024 mengenai PPN 12%, bagaimanakah penghitungan DPP dan PPN atas barang mewah yang dikenai PPnBM tersebut?",
    "options": {
      "A": "DPP Nilai Lain 11/12 dari harga jual, PPN 12%.",
      "B": "DPP penuh sebesar harga jual, PPN 11% = Rp110.000.000.",
      "C": "DPP penuh sebesar harga jual (Rp1.000.000.000), PPN tarif penuh 12% = Rp120.000.000.",
      "D": "PPN digabung dengan PPnBM menjadi 20% tetap."
    },
    "correct_option": "C",
    "explanation": "Berdasarkan PMK Nomor 131 Tahun 2024, mulai 1 Januari 2025 tarif PPN 12% dengan DPP penuh (Harga Jual/Nilai Impor) berlaku untuk BKP yang tergolong mewah (dikenai PPnBM), sedangkan BKP/JKP non-mewah menggunakan DPP Nilai Lain 11/12."
  },
  {
    "id": 68,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Karya (PKP) mengekspor barang jadi (tarif 0%) sekaligus menjual secara lokal kepada perusahaan yang mendapat fasilitas PPN Dibebaskan. Faktur Pajak Masukan atas jasa keamanan pabrik tidak dapat dipisahkan secara langsung. Bagaimanakah perlakuan atas Pajak Masukan atas jasa keamanan tersebut?",
    "options": {
      "A": "Seluruhnya dapat dikreditkan pada saat diperoleh.",
      "B": "Dapat dikreditkan secara proporsional menggunakan rumus perbandingan penyerahan yang PM-nya dapat dikreditkan (termasuk ekspor 0%) terhadap total penyerahan.",
      "C": "Seluruhnya tidak dapat dikreditkan.",
      "D": "Dibebankan sebagai Pajak Masukan khusus kode 08."
    },
    "correct_option": "B",
    "explanation": "Ekspor BKP (0%) termasuk penyerahan yang Pajak Masukannya dapat dikreditkan. Untuk PM yang digunakan bersama, bagian yang dapat dikreditkan dihitung secara proporsional sesuai Pasal 9 ayat (6) UU PPN."
  },
  {
    "id": 69,
    "subject": "PPN dan SPT PPN Lanjutan",
    "question": "PT Alfa (PKP) melaporkan SPT Masa PPN Masa Januari 2026 pada tanggal 20 Februari 2026. Pada bulan April 2026, PT Alfa menerima Nota Pembatalan jasa konsultansi dari kliennya PT Beta atas Faktur Pajak tertanggal 10 Januari 2026. Bagaimanakah perlakuan Nota Pembatalan tersebut?",
    "options": {
      "A": "Tidak dapat mengurangi Pajak Keluaran karena lewat 3 bulan.",
      "B": "Wajib membatalkan SPT Masa PPN Masa Pajak Januari 2026.",
      "C": "Dilaporkan pada SPT Masa PPN Masa Pajak April 2026 sebagai pengurang Pajak Keluaran PT Alfa dan pengurang Pajak Masukan PT Beta.",
      "D": "Wajib membuat Faktur Pajak Pengganti kode status 1."
    },
    "correct_option": "C",
    "explanation": "Sesuai PMK 65/PMK.03/2010, Nota Pembatalan JKP dicatat dan dilaporkan pada Masa Pajak saat Nota Pembatalan dibuat (April 2026) tanpa perlu pembetulan SPT Masa Januari 2026."
  },
  {
    "id": 70,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Tersangka tindak pidana perpajakan yang perkaranya sedang dalam tahap penyidikan oleh Penyidik Pegawai Negeri Sipil (PPNS) DJP ingin mengajukan penghentian penyidikan berdasarkan Pasal 44B ayat (2) UU KUP s.t.d.t.d. UU HPP (atas pelanggaran karena kealpaan Pasal 38). Berapakah sanksi denda yang wajib dilunasi selain pokok kerugian pada pendapatan negara?",
    "options": {
      "A": "Denda sebesar 1 kali jumlah pajak yang tidak atau kurang dibayar.",
      "B": "Denda sebesar 3 kali jumlah pajak yang tidak atau kurang dibayar.",
      "C": "Denda sebesar 4 kali jumlah pajak yang tidak atau kurang dibayar.",
      "D": "Denda sebesar 50% dari pokok pajak."
    },
    "correct_option": "A",
    "explanation": "Berdasarkan UU HPP Pasal 44B ayat (2), penghentian penyidikan atas: Pasal 38 (kealpaan) melunasi pokok + denda 1x; Pasal 39 (kesengajaan) melunasi pokok + denda 3x; Pasal 39A (faktur fiktif) melunasi pokok + denda 4x."
  },
  {
    "id": 71,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Dalam rangka penyelesaian sengketa pajak berganda internasional, PT Multinasional secara paralel sedang menempuh proses Banding di Pengadilan Pajak sekaligus mengajukan permohonan Mutual Agreement Procedure (MAP) berdasarkan PMK Nomor 172 Tahun 2023. Apakah pengajuan MAP otomatis menghentikan proses Banding di Pengadilan Pajak?",
    "options": {
      "A": "Tidak, proses MAP dan Banding dapat berjalan bersamaan, namun pelaksanaan kesepakatan bersama (MAP) harus memperhatikan Putusan Banding apabila putusan telah diucapkan sebelum persetujuan bersama dicapai.",
      "B": "Ya, Pengadilan Pajak wajib menangguhkan persidangan sampai MAP selesai.",
      "C": "Wajib Pajak dilarang mengajukan MAP apabila sudah mengajukan Banding.",
      "D": "Pengajuan MAP otomatis membatalkan seluruh sanksi denda banding."
    },
    "correct_option": "A",
    "explanation": "Sesuai UU KUP (Pasal 27C) dan PMK 172/2023, MAP dan proses keberatan/banding dapat ditempuh paralel. Apabila Putusan Banding terbit lebih dulu atas substansi yang sama, isi kesepakatan MAP mengacu pada putusan tersebut."
  },
  {
    "id": 72,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Dalam proses sengketa pajak di Pengadilan Pajak, pihak yang merasa keberatan atas Putusan Pengadilan Pajak dapat mengajukan Peninjauan Kembali (PK) kepada Mahkamah Agung. Sesuai Pasal 91 UU Pengadilan Pajak, salah satu alasan sah diajukannya PK adalah...",
    "options": {
      "A": "Keinginan Wajib Pajak untuk menunda pembayaran utang pajak.",
      "B": "Pergantian konsultan pajak setelah putusan dibacakan.",
      "C": "Perbedaan opini antara direksi baru dan direksi lama perusahaan.",
      "D": "Ditemukannya bukti tertulis baru (novum) yang penting dan bersifat menentukan yang apabila diketahui pada tahap persidangan akan menghasilkan putusan yang berbeda."
    },
    "correct_option": "D",
    "explanation": "Pasal 91 UU Pengadilan Pajak mengatur 5 alasan PK ke Mahkamah Agung, antara lain putusan didasarkan kebohongan/tipu muslihat, terdapat bukti tertulis baru penting (novum), dikabulkan hal yang tidak dituntut, bagian tuntutan belum diputus, atau putusan nyata-nyata tidak sesuai ketentuan hukum."
  },
  {
    "id": 73,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Dalam Undang-Undang Penagihan Pajak dengan Surat Paksa (PPSP), berapakah batas jangka waktu paling lama dilakukannya penyanderaan (gijzeling) terhadap Penanggung Pajak di tempat tertentu, dan berapa lama masa perpanjangan maksimalnya?",
    "options": {
      "A": "Paling lama 3 bulan dan dapat diperpanjang 3 bulan.",
      "B": "Paling lama 2 tahun dan dapat diperpanjang 1 tahun.",
      "C": "Paling lama 1 tahun dan tidak dapat diperpanjang.",
      "D": "Paling lama 6 bulan dan dapat diperpanjang paling lama 6 bulan."
    },
    "correct_option": "D",
    "explanation": "Berdasarkan Pasal 33 ayat (2) UU PPSP, penyanderaan dilakukan paling lama 6 bulan dan dapat diperpanjang paling lama 6 bulan."
  },
  {
    "id": 74,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Berdasarkan Pasal 32 ayat (3a) UU KUP jo. PMK Nomor 229/PMK.03/2014 (serta pembaruannya), pihak yang dapat ditunjuk sebagai Kuasa Wajib Pajak di hadapan DJP meliputi...",
    "options": {
      "A": "Semua pihak tanpa batasan sepanjang memiliki surat kuasa bermeterai.",
      "B": "Hanya akuntan publik bersertifikat CPA.",
      "C": "Konsultan pajak yang telah memiliki izin praktik resmi, atau karyawan tetap Wajib Pajak yang memenuhi persyaratan kompetensi tertentu di bidang perpajakan.",
      "D": "Hanya pengacara tanpa kewajiban memiliki pengetahuan perpajakan."
    },
    "correct_option": "C",
    "explanation": "Kuasa Wajib Pajak terdiri dari Konsultan Pajak (wajib memiliki izin praktik) dan pihak lain yaitu karyawan tetap Wajib Pajak yang menguasai ketentuan perpajakan serta melampirkan dokumen bukti persyaratan."
  },
  {
    "id": 75,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "PT Global menerima Surat Ketetapan Pajak Kurang Bayar (SKPKB) Tahun Pajak 2020 sebesar Rp2.000.000.000. Wajib Pajak tidak setuju dan berencana mengajukan Keberatan. Apabila PT Global tidak membayar jumlah yang disetujui (dalam hal pembahasan akhir WP menyetujui Rp0), bagaimanakah pengaruh pengajuan keberatan tersebut terhadap jatuh tempo pelunasan SKPKB?",
    "options": {
      "A": "Jatuh tempo pelunasan tetap 1 bulan sejak SKPKB diterbitkan.",
      "B": "DJP tetap berhak langsung menerbitkan Surat Paksa keesokan harinya.",
      "C": "Utang pajak otomatis dihapus sementara sampai pengadilan memutuskan.",
      "D": "Jangka waktu pelunasan atas jumlah pajak yang belum dibayar saat pengajuan keberatan tertangguh sampai dengan 1 bulan sejak tanggal penerbitan Surat Keputusan Keberatan."
    },
    "correct_option": "D",
    "explanation": "Sesuai Pasal 25 ayat (7) UU KUP, jangka waktu pelunasan pajak yang tidak disetujui dalam pembahasan akhir tertangguh sampai dengan 1 bulan sejak tanggal penerbitan Surat Keputusan Keberatan."
  },
  {
    "id": 76,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Dalam ketentuan Pasal 13 ayat (1) UU KUP s.t.d.t.d. UU HPP, DJP menerbitkan SKPKB atas Wajib Pajak yang diketahui melakukan tindak pidana di bidang perpajakan setelah lewat jangka waktu 5 tahun. Berapakah sanksi administrasi bunga yang berlaku apabila SKPKB diterbitkan karena alasan tersebut?",
    "options": {
      "A": "Bunga 2% per bulan maksimal 24 bulan.",
      "B": "Tidak dikenai sanksi administrasi apa pun karena sudah dipidana.",
      "C": "Denda tetap sebesar Rp1.000.000.",
      "D": "Bunga sebesar tarif bunga acuan ditambah uplift factor sesuai KMK per bulan (maksimal 24 bulan), atau jika setelah 5 tahun karena putusan pengadilan pidana tetap dapat diterbitkan SKPKB dengan sanksi bunga sesuai Pasal 13 ayat (5) UU HPP."
    },
    "correct_option": "D",
    "explanation": "Berdasarkan UU HPP, penerbitan SKPKB pasca daluwarsa 5 tahun karena tindak pidana tetap dapat dilakukan dengan sanksi bunga sesuai tarif KMK (menggantikan kenaikan 48% versi lama menjadi skema suku bunga KMK)."
  },
  {
    "id": 77,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "PT Sinar mengajukan permohonan pembetulan kesalahan tulis/hitung pada SKPKB berdasarkan Pasal 16 UU KUP kepada KPP. Berapa lama jangka waktu paling lama bagi DJP untuk menerbitkan keputusan atas permohonan pembetulan tersebut?",
    "options": {
      "A": "1 bulan sejak permohonan diterima.",
      "B": "3 bulan sejak permohonan diterima.",
      "C": "6 bulan sejak permohonan diterima; apabila lewat maka permohonan dianggap dikabulkan.",
      "D": "12 bulan sejak permohonan diterima."
    },
    "correct_option": "C",
    "explanation": "Sesuai Pasal 16 ayat (2) dan (3) UU KUP, DJP wajib menerbitkan keputusan paling lama 6 bulan sejak surat permohonan pembetulan diterima. Jika lewat batas waktu tersebut belum diputuskan, permohonan dianggap dikabulkan."
  },
  {
    "id": 78,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Apabila Wajib Pajak Orang Pribadi atau Badan dengan sengaja menyampaikan SPT yang isinya tidak benar atau tidak lengkap sehingga menimbulkan kerugian pada pendapatan negara (Pasal 39 ayat (1) UU KUP), ancaman sanksi pidana yang diatur adalah...",
    "options": {
      "A": "Pidana kurungan paling singkat 3 bulan dan paling lama 1 tahun.",
      "B": "Pidana penjara paling singkat 6 bulan dan paling lama 6 tahun serta denda paling sedikit 2 kali dan paling banyak 4 kali jumlah pajak terutang yang tidak atau kurang dibayar.",
      "C": "Hanya sanksi denda administrasi sebesar Rp500.000.",
      "D": "Pidana penjara paling lama 2 tahun tanpa denda."
    },
    "correct_option": "B",
    "explanation": "Pasal 39 ayat (1) UU KUP mengatur pidana penjara 6 bulan s.d. 6 tahun dan denda 2x s.d. 4x jumlah pajak terutang yang tidak atau kurang dibayar."
  },
  {
    "id": 79,
    "subject": "KUP, PPSP, PP & Sengketa",
    "question": "Dalam rangka menjamin pelunasan utang pajak yang sedang dalam sengketa atau proses penagihan, tindakan yang dilakukan Jurusita Pajak dengan cara memblokir rekening Wajib Pajak di bank dan menjual barang sitaan melalui kantor lelang negara diatur dalam...",
    "options": {
      "A": "UU Nomor 19 Tahun 1997 s.t.d.t.d. UU Nomor 19 Tahun 2000 tentang PPSP.",
      "B": "UU Nomor 10 Tahun 2020 tentang Bea Meterai.",
      "C": "UU Nomor 14 Tahun 2002 tentang Pengadilan Pajak.",
      "D": "UU Nomor 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan saja."
    },
    "correct_option": "A",
    "explanation": "Tata cara penagihan pajak aktif mulai dari Surat Teguran, Surat Paksa, Penyitaan (termasuk pemblokiran rekening bank), hingga Lelang diatur dalam UU PPSP."
  },
  {
    "id": 80,
    "subject": "PPh OP & Ekspatriat",
    "question": "Dr. Hans (WNA asal Jerman dengan keahlian tertentu di bidang teknik energi) resmi menjadi Subjek Pajak Dalam Negeri Indonesia pada tanggal 1 Maret 2025. Sepanjang tahun 2025, ia menerima gaji dari PT Energi Indonesia Rp1.500.000.000 dan dividen dari portofolio saham di Jerman Rp400.000.000. Berdasarkan Pasal 4 ayat (1a) UU PPh (UU Cipta Kerja/HPP) dan PMK 18/2021, bagaimanakah pemajakan atas penghasilan Dr. Hans?",
    "options": {
      "A": "Seluruh penghasilan (Indonesia dan Jerman) dikenai pajak di Indonesia (worldwide income) sejak tahun pertama.",
      "B": "Hanya dikenai pajak atas penghasilan yang diterima atau diperoleh dari Indonesia (territorial basis) selama 4 tahun pajak sejak menjadi SPDN.",
      "C": "Dikecualikan seluruhnya dari pajak di Indonesia karena merupakan tenaga ahli asing.",
      "D": "Dikenai PPh Pasal 26 tarif 20% atas seluruh penghasilan."
    },
    "correct_option": "B",
    "explanation": "Sesuai Pasal 4 ayat (1a) UU PPh dan PMK 18/2021, WNA yang telah menjadi SPDN dengan keahlian tertentu dikenai PPh hanya atas penghasilan dari Indonesia (teritorial) selama 4 tahun pajak pertama sejak menjadi SPDN."
  },
  {
    "id": 81,
    "subject": "PPh OP & Ekspatriat",
    "question": "Tuan Budi (WNI) bekerja sebagai konsultan di Dubai (UEA) selama 250 hari dalam jangka waktu 12 bulan tahun 2025 dan telah memenuhi syarat sebagai subjek pajak luar negeri (memiliki pusat kepentingan vital dan tempat tinggal tetap di Dubai) sesuai PMK Nomor 18/PMK.03/2021. Penghasilan dari pekerjaan di Dubai tersebut...",
    "options": {
      "A": "Wajib digabungkan dan dikenai pajak progresif di Indonesia.",
      "B": "Wajib dipotong PPh Pasal 21 oleh perusahaan Dubai.",
      "C": "Dikenai PPh Final 0,5% di Indonesia.",
      "D": "Tidak dikenai pajak di Indonesia karena Tuan Budi telah memenuhi persyaratan menjadi SPLN."
    },
    "correct_option": "D",
    "explanation": "Berdasarkan Pasal 2 ayat (3) dan (4) UU PPh jo. PMK 18/2021, WNI yang berada di luar Indonesia lebih dari 183 hari dalam 12 bulan serta memenuhi persyaratan tempat tinggal, pusat kegiatan utama, tempat menjalankan kebiasaan, status subjek pajak negara lain, dan kewajiban pajak telah lunas di negara lain diperlakukan sebagai SPLN."
  },
  {
    "id": 82,
    "subject": "PPh OP & Ekspatriat",
    "question": "Tuan Ardi (WP OP Dalam Negeri, status TK/0) memperoleh penghasilan neto dari dalam negeri sebesar Rp800.000.000 dan penghasilan neto dari properti sewa di Singapura sebesar Rp200.000.000 (telah dipotong pajak di Singapura sebesar Rp40.000.000). Berapakah PKP Tuan Ardi dan berapa batas maksimum PPh Pasal 24 yang dapat dikreditkan?",
    "options": {
      "A": "PKP Rp746.000.000; batas maks KPLN Rp0.",
      "B": "PKP Rp1.000.000.000; batas maks KPLN Rp40.000.000.",
      "C": "PKP Rp946.000.000; batas maks KPLN Rp45.560.000 (sehingga seluruh Rp40.000.000 dapat dikreditkan).",
      "D": "PKP Rp946.000.000; batas maks KPLN Rp20.000.000."
    },
    "correct_option": "C",
    "explanation": "Total neto = Rp1.000.000.000. PKP = Rp1.000.000.000 - PTKP Rp54.000.000 = Rp946.000.000. PPh terutang (tarif progresif UU HPP) = (5%x60jt) + (15%x190jt) + (25%x250jt) + (30%x446jt) = Rp3jt + Rp28,5jt + Rp62,5jt + Rp133,8jt = Rp227.800.000. Batas maks KPLN = (Rp200jt/Rp1M) x Rp227,8jt = Rp45.560.000. Karena pajak riil di Singapura Rp40jt < Rp45,56jt, seluruh Rp40.000.000 dapat dikreditkan."
  },
  {
    "id": 83,
    "subject": "PPh OP & Ekspatriat",
    "question": "Tuan Raka (WP OP Dalam Negeri) menerima dividen dari saham perusahaan publik yang tercatat di Bursa Efek New York (NYSE) sebesar Rp150.000.000. Sesuai PMK Nomor 18/PMK.03/2021, agar dividen luar negeri tersebut dikecualikan dari objek PPh di Indonesia, maka...",
    "options": {
      "A": "Otomatis bebas pajak tanpa syarat investasi.",
      "B": "Cukup diinvestasikan 10% saja.",
      "C": "Seluruh dividen harus diinvestasikan kembali di Indonesia minimal selama 3 tahun pajak.",
      "D": "Wajib dikonversi menjadi deposito di bank Singapura."
    },
    "correct_option": "C",
    "explanation": "Bagi WP OP Dalam Negeri, dividen luar negeri dari badan usaha yang sahamnya diperdagangkan di bursa efek (maupun non-bursa minimal 30% laba setelah pajak) dikecualikan dari objek PPh sepanjang diinvestasikan di Indonesia minimal selama 3 tahun pajak."
  },
  {
    "id": 84,
    "subject": "PPh OP & Ekspatriat",
    "question": "Dalam skema penggajian ekspatriat dengan perjanjian Tax Equalization, perusahaan memberikan tunjangan pajak dan menanggung biaya sekolah anak ekspatriat serta tempat tinggal (rumah dinas). Berdasarkan PMK Nomor 66 Tahun 2023 tentang Natura dan Kenikmatan, bagaimanakah perlakuan biaya sekolah anak ekspatriat tersebut bagi ekspatriat?",
    "options": {
      "A": "Dikecualikan dari objek PPh Pasal 21.",
      "B": "Dapat dikurangkan sebagai PTKP tambahan.",
      "C": "Dikenakan PPh Final sebesar 10%.",
      "D": "Merupakan objek PPh Pasal 21 karena bukan termasuk natura/kenikmatan yang dikecualikan."
    },
    "correct_option": "D",
    "explanation": "Fasilitas biaya pendidikan/sekolah anak pegawai di wilayah bukan daerah tertentu tidak termasuk dalam daftar natura/kenikmatan yang dikecualikan PMK 66/2023, sehingga seluruh nilainya menjadi objek PPh Pasal 21."
  },
  {
    "id": 85,
    "subject": "PPh OP & Ekspatriat",
    "question": "Seorang warga negara asing datang ke Indonesia untuk bekerja selama 120 hari dalam kurun waktu 12 bulan tanpa niat untuk bertempat tinggal di Indonesia. Ia menerima honorarium dari perusahaan Indonesia. Bagaimanakah status subjek pajak WNA tersebut?",
    "options": {
      "A": "Subjek Pajak Luar Negeri (penghasilan dipotong PPh Pasal 26 atau tunduk pada Pasal 15 P3B jika ada).",
      "B": "Subjek Pajak Dalam Negeri.",
      "C": "Wajib menyampaikan SPT Tahunan PPh OP 1770.",
      "D": "Berhak atas pengurangan PTKP penuh TK/0."
    },
    "correct_option": "A",
    "explanation": "Kehadiran kurang dari 183 hari dalam 12 bulan dan tidak memiliki niat bertempat tinggal di Indonesia menjadikan WNA berstatus SPLN, sehingga dikenai PPh Pasal 26 (kecuali dikecualikan P3B)."
  },
  {
    "id": 86,
    "subject": "PPh OP & Ekspatriat",
    "question": "Tuan Hendra dan Nyonya Maya (pasangan suami-istri, 1 anak) menandatangani perjanjian pisah harta (PH). Pada Tahun Pajak 2025, Tuan Hendra berpenghasilan neto Rp400.000.000 dan Nyonya Maya berpenghasilan neto Rp200.000.000. Berapakah PTKP gabungan yang digunakan untuk menghitung PPh terutang gabungan?",
    "options": {
      "A": "K/I/1 = Rp117.000.000",
      "B": "K/1 = Rp63.000.000",
      "C": "Masing-masing TK/0 = Rp54.000.000",
      "D": "K/0 = Rp58.500.000"
    },
    "correct_option": "A",
    "explanation": "Pada status PH/MT, penghasilan neto suami dan istri digabungkan lalu dikurangi PTKP gabungan K/I/1 = Rp54jt (WP) + Rp4,5jt (kawin) + Rp54jt (penghasilan istri digabung) + Rp4,5jt (1 tanggungan) = Rp117.000.000."
  },
  {
    "id": 87,
    "subject": "PPh OP & Ekspatriat",
    "question": "Tuan Dimas bekerja sebagai diplomat Indonesia yang bertugas di Kedutaan Besar RI di Tokyo selama 3 tahun penuh. Berdasarkan Pasal 2 ayat (3) UU PPh, bagaimanakah status kewajiban pajak Tuan Dimas di Indonesia?",
    "options": {
      "A": "Bukan Subjek Pajak Indonesia karena tinggal di luar negeri > 183 hari.",
      "B": "Tetap merupakan Subjek Pajak Dalam Negeri Indonesia.",
      "C": "Dikenakan PPh Pasal 26 atas gajinya.",
      "D": "Bebas pajak dan tidak wajib melaporkan SPT Tahunan."
    },
    "correct_option": "B",
    "explanation": "Pejabat perwakilan diplomatik dan konsulat Indonesia di luar negeri beserta keluarganya tetap berstatus Subjek Pajak Dalam Negeri Indonesia sesuai ketentuan Pasal 2 ayat (3) dan Pasal 3 UU PPh."
  },
  {
    "id": 88,
    "subject": "PBB-P5L",
    "question": "PT Tambang Mineral Nusantara mengelola objek pajak PBB-P5L sektor Pertambangan Mineral dan Batu Bara dengan total NJOP sebesar Rp120.000.000.000 dan NJOPTKP Rp12.000.000. Berapakah PBB-P5L terutang untuk tahun pajak tersebut?",
    "options": {
      "A": "Rp119.988.000",
      "B": "Rp239.976.000",
      "C": "Rp240.000.000",
      "D": "Rp599.940.000"
    },
    "correct_option": "B",
    "explanation": "NJOPKP = Rp120.000.000.000 - Rp12.000.000 = Rp119.988.000.000. Sektor Pertambangan (P3) menggunakan NJKP 40%. PBB terutang = 0,5% x 40% x Rp119.988.000.000 = Rp239.976.000."
  },
  {
    "id": 89,
    "subject": "PBB-P5L",
    "question": "Berdasarkan PMK Nomor 186/PMK.03/2019 tentang Klasifikasi Objek Pajak dan Tata Cara Penetapan NJOP PBB, bagaimanakah cara menentukan NJOP untuk objek pajak PBB sektor Perkebunan dan Perhutanan?",
    "options": {
      "A": "Hanya berdasarkan harga jual transaksi terakhir di wilayah kecamatan.",
      "B": "Seluruh lahan perkebunan dikenai tarif flat Rp10.000 per meter persegi.",
      "C": "Menggunakan pendekatan data pasar, pendekatan biaya, dan/atau pendekatan kapitalisasi pendapatan sesuai komponen bumi dan bangunan termasuk biaya investasi tanaman.",
      "D": "Ditetapkan sepenuhnya oleh Pemerintah Daerah setempat."
    },
    "correct_option": "C",
    "explanation": "PMK 186/2019 mengatur penilaian objek PBB-P5L melalui pendekatan data pasar, biaya (termasuk Biaya Investasi Tanaman untuk perkebunan), dan/atau kapitalisasi pendapatan."
  },
  {
    "id": 90,
    "subject": "PBB-P5L",
    "question": "Wajib Pajak sektor PBB-P5L wajib menyampaikan Surat Pemberitahuan Objek Pajak (SPOP) yang telah diisi dengan jelas, benar, dan lengkap paling lama berapa hari setelah tanggal diterimanya SPOP oleh Wajib Pajak?",
    "options": {
      "A": "14 hari kerja",
      "B": "60 hari",
      "C": "30 hari",
      "D": "90 hari"
    },
    "correct_option": "C",
    "explanation": "Berdasarkan Pasal 9 ayat (2) UU PBB, SPOP wajib dikembalikan kepada DJP selambat-lambatnya 30 hari setelah tanggal diterimanya SPOP oleh Wajib Pajak."
  },
  {
    "id": 91,
    "subject": "PBB-P5L",
    "question": "PT Perkebunan Sawit Jaya terlambat melunasi SPPT PBB-P5L sebesar Rp500.000.000 setelah lewat jatuh tempo 6 bulan selama 3 bulan. Sesuai UU PBB dan penyesuaian sanksi bunga UU HPP, keterlambatan pembayaran SPPT PBB dikenai sanksi administrasi berupa...",
    "options": {
      "A": "Denda tetap sebesar 50%.",
      "B": "Denda 2% per bulan (atau sesuai tarif bunga KMK) untuk paling lama 24 bulan.",
      "C": "Kenaikan 100% dari pokok PBB.",
      "D": "Pencabutan hak guna usaha (HGU)."
    },
    "correct_option": "B",
    "explanation": "Sesuai Pasal 11 ayat (3) UU PBB, PBB yang pada saat jatuh tempo tidak dibayar atau kurang dibayar dikenai denda administrasi 2% sebulan dihitung sejak saat jatuh tempo sampai hari pembayaran untuk jangka waktu paling lama 24 bulan."
  },
  {
    "id": 92,
    "subject": "PBB-P5L",
    "question": "Objek pajak PBB-P5L sektor Pertambangan Minyak dan Gas Bumi (Migas) yang berada di wilayah perairan lepas pantai (offshore) merupakan objek pemungutan PBB yang dikelola oleh...",
    "options": {
      "A": "Pemerintah Pusat melalui Direktorat Jenderal Pajak (KPP Minyak dan Gas Bumi / KPP Pratama yang ditunjuk).",
      "B": "Pemerintah Provinsi.",
      "C": "Pemerintah Kabupaten/Kota terdekat.",
      "D": "Kementerian Kelautan dan Perikanan."
    },
    "correct_option": "A",
    "explanation": "Seluruh PBB sektor P5L (Perkebunan, Perhutanan, Pertambangan, dan Sektor Lainnya termasuk offshore) tetap menjadi kewenangan administrasi Pemerintah Pusat (DJP)."
  },
  {
    "id": 93,
    "subject": "Bea Meterai",
    "question": "Berdasarkan UU Nomor 10 Tahun 2020 tentang Bea Meterai, pada saat apakah dokumen transaksi surat berharga (seperti trade confirmation transaksi saham di Bursa Efek Indonesia) dengan nilai nominal di atas Rp10.000.000 terutang Bea Meterai?",
    "options": {
      "A": "Pada saat investor membuka rekening efek.",
      "B": "Pada akhir tahun buku emiten.",
      "C": "Hanya saat saham dijual kembali dengan keuntungan.",
      "D": "Pada saat dokumen selesai dibuat oleh perantara pedagang efek / saat transaksi saham dilakukan."
    },
    "correct_option": "D",
    "explanation": "Sesuai Pasal 3 ayat (2) huruf e dan Pasal 8 UU Nomor 10 Tahun 2020, dokumen transaksi surat berharga terutang Bea Meterai pada saat dokumen selesai dibuat (dengan batasan nilai tertentu sesuai peraturan pelaksanaan)."
  },
  {
    "id": 94,
    "subject": "Bea Meterai",
    "question": "Apabila suatu dokumen perjanjian lintas batas ditandatangani di London pada 1 Juni 2025 tanpa Bea Meterai, dan kemudian pada 10 Maret 2026 dokumen tersebut dibawa ke Jakarta dan dimintakan Pemeteraian Kemudian oleh pejabat berwenang karena kelalaian pembayaran, berapakah sanksi administrasi yang dikenakan sesuai Pasal 18 UU Bea Meterai?",
    "options": {
      "A": "Bea Meterai terutang Rp10.000 ditambah sanksi administrasi sebesar 100% (total Rp20.000).",
      "B": "Sanksi tetap sebesar Rp500.000.",
      "C": "Sanksi sebesar 50% dari nilai kontrak.",
      "D": "Tidak ada sanksi apabila nilai kontrak di atas Rp1 miliar."
    },
    "correct_option": "A",
    "explanation": "Berdasarkan Pasal 18 ayat (1) dan (2) UU Nomor 10 Tahun 2020, Pemeteraian Kemudian atas dokumen yang tidak/kurang dibayar Bea Meterainya dikenai Bea Meterai terutang sebesar Rp10.000 ditambah sanksi administrasi 100% (total Rp20.000)."
  },
  {
    "id": 95,
    "subject": "Bea Meterai",
    "question": "Terdapat tiga perusahaan (PT A, PT B, dan PT C) menandatangani kontrak joint venture secara elektronik (dokumen digital) yang masing-masing pihak menerima salinan resmi elektronik. Bagaimanakah kewajiban penggunaan meterai elektronik (e-Meterai) menurut UU Nomor 10 Tahun 2020?",
    "options": {
      "A": "Masing-masing dokumen elektronik asli yang diterima oleh PT A, PT B, dan PT C terutang Bea Meterai Rp10.000 dan dibubuhi e-Meterai.",
      "B": "Cukup satu e-Meterai saja untuk ketiga perusahaan.",
      "C": "Dokumen elektronik dikecualikan dari objek Bea Meterai.",
      "D": "Hanya pihak yang berstatus PKP yang wajib membubuhkan e-Meterai."
    },
    "correct_option": "A",
    "explanation": "UU Nomor 10 Tahun 2020 menyetarakan dokumen elektronik dengan dokumen kertas. Untuk perjanjian yang dibuat oleh lebih dari 2 pihak, masing-masing pihak terutang Bea Meterai atas dokumen yang diterimanya."
  },
  {
    "id": 96,
    "subject": "Bea Meterai",
    "question": "Dokumen berikut ini yang merupakan objek Bea Meterai Rp10.000 berdasarkan Pasal 3 ayat (2) UU Nomor 10 Tahun 2020 adalah...",
    "options": {
      "A": "Surat keterangan domisili dari kelurahan.",
      "B": "Dokumen pernyataan jumlah uang dengan nilai nominal lebih dari Rp5.000.000 yang menyatakan penerimaan uang atau pelunasan utang.",
      "C": "Surat tanda penyimpanan barang di gudang pelabuhan.",
      "D": "Kuitansi penerimaan uang negara dari kas daerah."
    },
    "correct_option": "B",
    "explanation": "Dokumen yang menyatakan jumlah uang dengan nilai nominal > Rp5.000.000 yang menyebutkan penerimaan uang atau berisi pengakuan bahwa utang seluruhnya/sebagian telah dilunasi terutang Bea Meterai Rp10.000."
  },
  {
    "id": 97,
    "subject": "Etika Profesi Konsultan Pajak",
    "question": "Berdasarkan ketentuan izin praktik Konsultan Pajak (PMK 111/PMK.03/2014 s.t.d.t.d. PMK 175/2022 & PMK 55/2026), pemegang Sertifikat/SKK Konsultan Pajak Tingkat C berhak memberikan jasa konsultasi dan mewakili...",
    "options": {
      "A": "Hanya Wajib Pajak Orang Pribadi dalam negeri.",
      "B": "Hanya Wajib Pajak yang bergerak di sektor UMKM.",
      "C": "Seluruh Wajib Pajak, baik Orang Pribadi, Badan dalam negeri, maupun Badan PMA, Bentuk Usaha Tetap (BUT), dan transaksi lintas negara (internasional).",
      "D": "Hanya sengketa PBB-P5L dan Bea Meterai."
    },
    "correct_option": "C",
    "explanation": "Izin praktik Konsultan Pajak Tingkat C merupakan kualifikasi tertinggi yang berwenang memberikan jasa kepada seluruh Wajib Pajak termasuk Orang Pribadi, Badan dalam negeri, PMA, BUT, serta transaksi internasional berdasarkan P3B."
  },
  {
    "id": 98,
    "subject": "Etika Profesi Konsultan Pajak",
    "question": "Seorang Konsultan Pajak Tingkat C menghadapi situasi di mana dua perusahaan yang sedang bersengketa kepemilikan saham sama-sama meminta dirinya menjadi Kuasa Wajib Pajak dalam kasus pemeriksaan pajak yang saling berkaitan. Tindakan yang sesuai dengan Kode Etik Profesi Konsultan Pajak adalah...",
    "options": {
      "A": "Menerima keduanya demi meningkatkan pendapatan kantor konsultan.",
      "B": "Menyerahkan kasus kepada staf magang tanpa persetujuan klien.",
      "C": "Membocorkan dokumen klien pertama kepada klien kedua agar proses selesai lebih cepat.",
      "D": "Menolak untuk mewakili salah satu atau kedua belah pihak apabila terdapat benturan kepentingan (conflict of interest) yang tidak dapat diatasi secara objektif dan transparan."
    },
    "correct_option": "D",
    "explanation": "Kode Etik Profesi mewajibkan konsultan pajak menjaga independensi, integritas, dan menghindari benturan kepentingan (conflict of interest) dalam menangani klien."
  },
  {
    "id": 99,
    "subject": "Etika Profesi Konsultan Pajak",
    "question": "Sebagai pemegang izin praktik Konsultan Pajak, kewajiban berkelanjutan setiap tahun yang wajib dipenuhi agar izin praktik tetap aktif meliputi...",
    "options": {
      "A": "Menjadi anggota asosiasi profesi konsultan pajak terdaftar, memenuhi Satuan Kredit Pengembangan Profesional Berkelanjutan (SKP PPL), dan menyampaikan laporan tahunan konsultan pajak.",
      "B": "Membayar dividen tahunan kepada asosiasi profesi.",
      "C": "Mengikuti ujian ulang setiap 2 tahun sekali.",
      "D": "Memiliki minimal 50 orang klien korporasi."
    },
    "correct_option": "A",
    "explanation": "Konsultan pajak wajib mematuhi kode etik, terdaftar pada asosiasi profesi resmi, memenuhi kewajiban Pengembangan Profesional Berkelanjutan (PPL), serta menyampaikan laporan tahunan kegiatan konsultan pajak tepat waktu."
  },
  {
    "id": 100,
    "subject": "Etika Profesi Konsultan Pajak",
    "question": "Seorang klien meminta Konsultan Pajak untuk merekayasa faktur jasa fiktif dari perusahaan luar negeri guna memperbesar biaya dan mengecilkan PPh Badan terutang. Sikap profesional yang wajib diambil oleh Konsultan Pajak berdasarkan Kode Etik Profesi adalah...",
    "options": {
      "A": "Menolak dengan tegas permintaan tersebut, memberikan edukasi mengenai konsekuensi sanksi pidana perpajakan, dan jika klien tetap memaksa maka mengakhiri perikatan jasa.",
      "B": "Memenuhi permintaan klien selama klien menandatangani surat pernyataan tanggung jawab penuh.",
      "C": "Membantu mencarikan vendor luar negeri dengan biaya yang lebih kecil.",
      "D": "Mengurangi separuh nilai faktur fiktif agar tidak terdeteksi sistem DJP."
    },
    "correct_option": "A",
    "explanation": "Konsultan pajak wajib menjunjung tinggi kepatuhan terhadap peraturan perundang-undangan perpajakan, dilarang membantu tindakan penghindaran pajak ilegal (tax evasion), dan wajib menolak/mengakhiri perikatan apabila klien memaksakan praktik melanggar hukum."
  }
];
