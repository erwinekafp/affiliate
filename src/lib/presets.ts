import {
  EditingThemePreset,
  HookFormulaPreset,
  MoodPreset,
  PlatformId,
  ProductCategory,
} from './types';

export const GOOGLE_FLOW_URL = 'https://flow.google';
export const GOOGLE_FLOW_LABS_URL = 'https://labs.google/fx/tools/flow';

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string; sampleProduct: string }[] = [
  { id: 'skincare', label: 'Skincare & Beauty', sampleProduct: 'Serum Glass Skin Niacinamide 10%' },
  { id: 'fashion', label: 'Fashion & Aksesoris', sampleProduct: 'Tas Bahu Kulit Minimalis Anti Air' },
  { id: 'gadget', label: 'Gadget & Elektronik', sampleProduct: 'Mini Tripod Magnetic MagSafe 360°' },
  { id: 'home', label: 'Home & Living', sampleProduct: 'Blender Portable USB 6 Mata Pisau' },
  { id: 'food', label: 'Makanan & Minuman', sampleProduct: 'Matcha Latte Ceremonial Bubuk Premium' },
  { id: 'health', label: 'Kesehatan & Fitness', sampleProduct: 'Botol Minum Smart Tracker 1 Liter' },
  { id: 'other', label: 'Produk Umum Lainnya', sampleProduct: 'Parfum Unisex Tahan 12 Jam' },
];

export const PLATFORMS: { id: PlatformId; label: string; ctaDefault: string }[] = [
  { id: 'tiktok', label: 'TikTok Shop', ctaDefault: 'Cek keranjang kuning sebelum kehabisan!' },
  { id: 'shopee', label: 'Shopee Video', ctaDefault: 'Klik keranjang oranye mumpung masih promo!' },
  { id: 'reels', label: 'Instagram Reels', ctaDefault: 'Komen "MAU" atau klik link di bio sekarang!' },
  { id: 'shorts', label: 'YouTube Shorts', ctaDefault: 'Link produk resmi ada di deskripsi & pinned comment!' },
];

export const MOOD_PRESETS: MoodPreset[] = [
  {
    id: 'soft-aesthetic',
    name: 'Soft Aesthetic / Clean Girl',
    tagline: 'Bersih, tenang, pencahayaan pagi hari yang bikin produk terlihat mahal & terpercaya.',
    badge: 'High Trust',
    energyLevel: 4,
    bpmRange: '85–95 BPM',
    palette: ['#F6EFE8', '#E2C9B5', '#7B6658'],
    lightingEn:
      'soft diffused morning window light, gentle natural shadows, airy pastel highlights, clean neutral cream backdrop',
    lightingId: 'Cahaya jendela pagi lembut (diffused), bayangan halus, tone krem pastel',
    atmosphereEn: 'calm, serene, minimalist lifestyle aesthetic with warm authentic comfort',
    colorGradeNote: 'Turunkan kontras -10, naikkan warmth +12, shadow agak fade (+15)',
    bestFor: ['Skincare', 'Parfum', 'Fashion Minimalis', 'Home Aesthetic'],
  },
  {
    id: 'brutal-hardsell',
    name: 'Brutal Hard-Sell / Flash Sale',
    tagline: 'Energi tinggi, kontras tajam, ritme agresif buat stop-scroll dan checkout cepat.',
    badge: 'Conversion King',
    energyLevel: 10,
    bpmRange: '128–142 BPM',
    palette: ['#FF2E4C', '#FFD426', '#141418'],
    lightingEn:
      'high-contrast crisp studio ring-light and vibrant accent rim light, sharp edges, punchy commercial clarity',
    lightingId: 'Studio ring-light terang kontras tinggi dengan rim light tajam',
    atmosphereEn: 'urgent, energetic, high-converting viral shopping liveliness',
    colorGradeNote: 'Naikkan vibrance +18, sharpness +25, clarity +15 biar produk "pop"',
    bestFor: ['Promo Diskon', 'Gadget', 'Peralatan Rumah', 'Produk Viral Murah'],
  },
  {
    id: 'ugc-curhat',
    name: 'UGC Curhat / Honest Review',
    tagline: 'Terasa seperti teman sendiri yang review jujur pakai HP di kamar, anti-iklan kaku.',
    badge: 'FYPs Favorite',
    energyLevel: 7,
    bpmRange: '100–115 BPM',
    palette: ['#D9A98B', '#F4F1EA', '#3A4352'],
    lightingEn:
      'authentic indoor warm ambient room lighting mixed with natural daylight, realistic smartphone camera exposure',
    lightingId: 'Lampu kamar hangat + cahaya alami siang, eksposur kamera HP natural',
    atmosphereEn: 'intimate, relatable, candid everyday Indonesia creator bedroom/living room vibe',
    colorGradeNote: 'Biarkan natural, cukup koreksi white balance kulit & naikkan exposure +5',
    bestFor: ['Semua Kategori', 'Testimoni Pemakaian', 'Problem-Solving'],
  },
  {
    id: 'luxury-editorial',
    name: 'Luxury Editorial / Old Money',
    tagline: 'Visual mewah, slow motion dramatis, pencahayaan sinematik kelas brand papan atas.',
    badge: 'High Ticket',
    energyLevel: 5,
    bpmRange: '70–85 BPM',
    palette: ['#181614', '#C8A45D', '#EDE6D8'],
    lightingEn:
      'dramatic golden hour rim lighting, deep velvety shadows, specular highlights glinting off product texture',
    lightingId: 'Rim light keemasan dramatis, bayangan dalam, kilau mewah pada tekstur produk',
    atmosphereEn: 'opulent, high-fashion commercial look, refined and sophisticated elegance',
    colorGradeNote: 'Highlight warm gold, shadow agak dingin (teal/charcoal), film grain 8%',
    bestFor: ['Tas & Jam Tangan', 'Parfum', 'Skincare Premium', 'Gadget Flagship'],
  },
  {
    id: 'problem-solution',
    name: 'Problem-Solution / Edukasi',
    tagline: 'Terang, klinis, fokus pada pembuktian langsung & demonstrasi fungsi sebelum-sesudah.',
    badge: 'High Retention',
    energyLevel: 8,
    bpmRange: '108–120 BPM',
    palette: ['#EFF7FF', '#2563EB', '#0F172A'],
    lightingEn:
      'bright even clinical daylight studio illumination, crystal-clear detail visibility, clean white and cool blue accents',
    lightingId: 'Cahaya daylight rata super jelas agar detail tekstur & hasil terlihat nyata',
    atmosphereEn: 'informative, credible, demonstration-driven visual proof',
    colorGradeNote: 'Netral & bersih, white balance sejuk, naikkan detail/structure +20',
    bestFor: ['Serum Jerawat', 'Alat Kebersihan', 'Suplemen', 'Tech Accessories'],
  },
  {
    id: 'cozy-lifestyle',
    name: 'Cozy Home / Golden Hour',
    tagline: 'Hangat seperti sore hari di kafe atau ruang tamu impian, bikin audiens pengen punya hidup itu.',
    badge: 'Save & Share',
    energyLevel: 6,
    bpmRange: '88–102 BPM',
    palette: ['#F3A85A', '#7A4E2D', '#FAF3E6'],
    lightingEn:
      'warm golden hour sunlight streaming diagonally across wooden surfaces, soft bokeh background, cozy amber glow',
    lightingId: 'Sinar matahari sore keemasan miring, bokeh hangat, nuansa kayu & kain linen',
    atmosphereEn: 'aspirational, warm, inviting daily routine storytelling',
    colorGradeNote: 'Warmth +20, tint +4, soft glow effect pada highlights',
    bestFor: ['Minuman/Snack', 'Dekorasi Rumah', 'Perlengkapan Dapur', 'Outfit Santai'],
  },
];

export const EDITING_THEMES: EditingThemePreset[] = [
  {
    id: 'fast-cut-viral',
    name: 'Fast-Cut TikTok Viral',
    tagline: 'Potongan cepat tiap 0.8–1.5 detik, zoom punch, & transisi dinamis biar mata gak sempat kedip.',
    cutPace: '0.8 – 1.4 detik per klip',
    transitionStyle: 'Whip pan, Match cut, Zoom-in punch 115%',
    textStyle: 'Bold Sans-serif kuning/putih dengan stroke hitam tebal di tengah-atas',
    audioDirection: 'Whoosh di tiap transisi + Pop ding saat sebut harga/keunggulan',
    cameraStyleEn:
      'dynamic fast-paced handheld punch-in camera motion, energetic snap zoom toward the product',
    editingNotesId: [
      'Buang semua jeda napas (jump cut ketat).',
      'Tambahkan keyframe scale 100% -> 112% di detik 0.1 untuk efek punch.',
      'Pasang sound effect "Whoosh" + "Camera Shutter" saat ganti angle.',
    ],
    capcutPresetTip: 'Gunakan animasi In: "Zoom 1" (0.2s) + Auto Caption gaya "Highlight Kuning".',
  },
  {
    id: 'ugc-handheld',
    name: 'UGC Handheld Authentic',
    tagline: 'Gaya ngobrol langsung ke kamera depan HP sambil pegang produk, paling natural untuk konversi.',
    cutPace: '2.0 – 3.5 detik per klip (mengikuti intonasi bicara)',
    transitionStyle: 'Natural jump-cut, B-roll overlay di atas suara VO',
    textStyle: 'Font standar TikTok Classic latar putih/hitam transparan',
    audioDirection: 'Vokal jernih di depan (-3dB), musik latar lofi pelan (-22dB)',
    cameraStyleEn:
      'eye-level authentic handheld smartphone selfie framing with subtle organic natural micro-movement',
    editingNotesId: [
      'Mulai 1 detik pertama dengan gerakan tangan mendekatkan produk ke lensa.',
      'Saat menjelaskan keunggulan, timpa wajah model dengan klip B-roll close-up produk.',
      'Gunakan subtitle ukuran sedang di area aman (jangan tertutup caption bawah).',
    ],
    capcutPresetTip: 'Pakai fitur "Reduce Noise" pada vokal + Auto Captions font "System/Jakarta Sans".',
  },
  {
    id: 'cinematic-broll',
    name: 'Cinematic B-Roll Showcase',
    tagline: 'Gerakan gimbal halus, rack focus, dan close-up tekstur produk yang bikin audiens terpukau.',
    cutPace: '1.8 – 2.8 detik dengan speed ramp (cepat-lambat)',
    transitionStyle: 'Smooth dissolve, Speed-ramp blur, Match action orbit',
    textStyle: 'Minimalist modern tracking lebar, huruf tipis elegan warna putih/krem',
    audioDirection: 'Deep bass riser, suara foley lembut, BGM aesthetic beat drop',
    cameraStyleEn:
      'smooth stabilized gimbal orbit shot, shallow depth of field f/1.8, cinematic rack focus from model to product',
    editingNotesId: [
      'Terapkan kurva Speed Ramp (Montage/Hero) saat kamera memutar ke arah produk.',
      'Tambahkan sedikit Motion Blur (15-20%) biar transisi terasa mulus.',
      'Sisipkan 1-2 shot macro detail kemasan atau bahan.',
    ],
    capcutPresetTip: 'Speed -> Curve -> "Hero" atau "Bullet" lalu aktifkan Optical Flow.',
  },
  {
    id: 'asmr-sensory',
    name: 'ASMR & Sensory Texture',
    tagline: 'Extreme close-up suara buka kemasan, tuang, oles, atau klik yang memicu kepuasan sensorik.',
    cutPace: '2.2 – 4.0 detik fokus pada satu aksi sensorik',
    transitionStyle: 'Hard cut sinkron dengan bunyi klik/buka tutup produk',
    textStyle: 'Teks super minimal di pojok/tengah kecil biar tidak menutupi visual',
    audioDirection: 'Foley crisp (klik tutup, gesekan kain, tuangan cairan) tanpa musik berisik',
    cameraStyleEn:
      'extreme macro 100mm lens close-up, crystal sharp focus on product texture, droplets, and tactile interaction',
    editingNotesId: [
      'Naikkan volume suara asli/SFX klik & tekstur (atau generate sound cue di Veo 3).',
      'Jangan pakai musik terlalu keras agar sensasi ASMR tetap dominan.',
      'Cut tepat di puncak suara (misal bunyi "klik" tutup botol).',
    ],
    capcutPresetTip: 'Boost EQ frekuensi tinggi untuk suara renyah + tambahkan 10% Vignette.',
  },
  {
    id: 'before-after-reveal',
    name: 'Before-After Split & Reveal',
    tagline: 'Perbandingan kontras kondisi sebelum dan sesudah pakai produk, paling kuat buat pembuktian.',
    cutPace: '1.5 – 2.5 detik (masalah cepat, hasil agak tahan)',
    transitionStyle: 'Slide wipe kiri-kanan, Flash white reveal, Split screen 50/50',
    textStyle: 'Badge label merah "SEBELUM" dan hijau/biru "SESUDAH"',
    audioDirection: 'Record scratch/error di bagian Before -> Chime/Sparkle di After',
    cameraStyleEn:
      'locked-off tripod comparison framing transforming into a dramatic bright reveal shot with clear visual contrast',
    editingNotesId: [
      'Buat klip "Before" sedikit lebih kusam/redup dan beri label masalah yang jelas.',
      'Saat masuk klip "After", beri flash putih 0.1s + suara "Ding!" + pencahayaan cerah.',
      'Tahan shot hasil akhir minimal 2 detik agar pembeli sempat melihat detailnya.',
    ],
    capcutPresetTip: 'Gunakan Overlay -> Mask -> Split untuk efek geser Before/After.',
  },
  {
    id: 'pov-first-person',
    name: 'POV First-Person Hands-On',
    tagline: 'Sudut pandang orang pertama (tangan sendiri), bikin penonton merasa langsung mencoba produknya.',
    cutPace: '1.2 – 2.2 detik mengikuti gerakan tangan',
    transitionStyle: 'Whip hand-cover transition, POV match cut',
    textStyle: 'Gaya POV Storytelling ("POV: Kamu nemu...") warna putih berbingkai',
    audioDirection: 'Suara aktivitas natural + BGM indie/upbeat ringan',
    cameraStyleEn:
      'first-person POV camera perspective looking down at hands unboxing and demonstrating the product naturally',
    editingNotesId: [
      'Pastikan tangan tetap berada di sepertiga tengah frame agar tidak tertutup UI TikTok.',
      'Gunakan teks pembuka format "POV: ..." di 2 detik pertama.',
      'Tunjukkan ukuran asli produk saat digenggam tangan supaya pembeli yakin.',
    ],
    capcutPresetTip: 'Pakai stabilizer ringan + filter warna "Clear/Warm" 20%.',
  },
];

export const HOOK_FORMULAS: HookFormulaPreset[] = [
  {
    id: 'pain-point',
    name: 'Pain Point / Teguran Langsung',
    angle: 'Menyentil masalah yang sering bikin audiens frustrasi lalu langsung sodorkan solusi.',
    exampleTemplate: 'Stop scroll kalau kamu masih sering capek gara-gara masalah tanpa {product}!',
    visualCueEn:
      'dramatic frustrated expression turning instantly into relieved smile as the product appears in frame',
    retentionTrigger: 'Relatability instan di 1.5 detik awal',
  },
  {
    id: 'curiosity-gap',
    name: 'Curiosity / Rahasia Terbongkar',
    angle: 'Memancing rasa penasaran tentang fitur atau hasil yang jarang orang tahu.',
    exampleTemplate: 'Ternyata ini alasan kenapa banyak yang pindah ke {product} minggu ini...',
    visualCueEn:
      'leaning closer to the camera in a secretive conspiratorial gesture while holding the product near lens',
    retentionTrigger: 'Open loop psikologis yang memaksa nonton sampai demo',
  },
  {
    id: 'social-proof',
    name: 'FOMO / Viral Social Proof',
    angle: 'Memanfaatkan efek kerumunan dan kelangkaan stok agar audiens takut ketinggalan.',
    exampleTemplate: 'Pantesan {product} selalu ludes tiap live, ternyata aslinya begini!',
    visualCueEn:
      'excited unboxing moment with expressive wide eyes, pointing enthusiastically at the product details',
    retentionTrigger: 'Validasi sosial & ketakutan kehabisan promo',
  },
  {
    id: 'shock-comparison',
    name: 'Price-Value Shock',
    angle: 'Membandingkan kualitas kelas atas dengan harga terjangkau atau promo gila.',
    exampleTemplate: 'Gak masuk akal sih, kualitas kayak gini cuma segini pas promo {product}!',
    visualCueEn:
      'jaw-drop surprised reaction holding the product close to camera, showcasing premium finish and detail',
    retentionTrigger: 'Kesenjangan ekspektasi harga vs kualitas visual',
  },
  {
    id: 'direct-demo',
    name: 'Visual Proof 3 Detik',
    angle: 'Tanpa basa-basi, langsung tunjukkan aksi/hasil paling memuaskan di frame pertama.',
    exampleTemplate: 'Lihat hasil {product} dalam 3 detik—tanpa edit, langsung kelihatan bedanya!',
    visualCueEn:
      'immediate satisfying live demonstration of the product in action right at frame one, crystal-clear visual payoff',
    retentionTrigger: 'Kepuasan visual instan (visual hook)',
  },
];

export const SAMPLE_PRODUCTS = [
  {
    label: 'Skincare Serum',
    productName: 'Lumina Glow Niacinamide 10% Serum',
    category: 'skincare' as ProductCategory,
    benefits: [
      'Mencerahkan kulit kusam & bekas jerawat dalam 7 hari',
      'Tekstur ringan cepat meresap tanpa rasa lengket',
      'BPOM aman untuk kulit sensitif & busui',
    ],
    pricePromo: 'Promo Twinpack Rp 69.000 + Gratis Ongkir',
    targetAudience: 'Wanita 18–32 tahun aktif kuliah & kerja',
    modelDescription: 'Wanita Indonesia 23 tahun kulit sawo matang glowing, rambut rapi / hijab earth tone',
  },
  {
    label: 'Gadget Tripod MagSafe',
    productName: 'AeroLock Magnetic Tripod MagSafe 360°',
    category: 'gadget' as ProductCategory,
    benefits: [
      'Magnet super kuat N52 anti jatuh meski dipakai lari',
      'Lipat ringkas muat saku celana & bisa jadi tongsis 1.2 meter',
      'Sudah termasuk remote bluetooth jarak 10 meter',
    ],
    pricePromo: 'Flash Sale Rp 119.000 (Harga normal 249rb)',
    targetAudience: 'Content creator, affiliate pemula, traveler',
    modelDescription: 'Pria/Wanita muda Indonesia 25 tahun outfit smart casual urban, ekspresif',
  },
  {
    label: 'Tas Fashion Viral',
    productName: 'Vela Minimalist Croissant Shoulder Bag',
    category: 'fashion' as ProductCategory,
    benefits: [
      'Kulit PU premium anti air & tidak mudah mengelupas',
      'Muat HP, dompet panjang, powerbank, dan makeup pouch',
      'Desain Korea clean aesthetic cocok untuk ngantor hingga hangout',
    ],
    pricePromo: 'Cuma Rp 89.000 hari ini, tersedia 5 warna pastel',
    targetAudience: 'Mahasiswi & wanita karier usia 19–30 tahun',
    modelDescription: 'Wanita Indonesia 24 tahun stylish Korean look, blazer krem & celana bahan',
  },
];
