import {
  EDITING_THEMES,
  HOOK_FORMULAS,
  MOOD_PRESETS,
  PLATFORMS,
} from './presets';
import {
  AffiliateFormInput,
  EditingThemePreset,
  HookFormulaPreset,
  MoodPreset,
  ProductCategory,
  ScenePrompt,
  VideoBlueprint,
} from './types';

function pickMood(id: string): MoodPreset {
  return MOOD_PRESETS.find((m) => m.id === id) ?? MOOD_PRESETS[0];
}

function pickEditing(id: string): EditingThemePreset {
  return EDITING_THEMES.find((e) => e.id === id) ?? EDITING_THEMES[0];
}

function pickHook(id: string): HookFormulaPreset {
  return HOOK_FORMULAS.find((h) => h.id === id) ?? HOOK_FORMULAS[0];
}

function sanitizeTag(tag: string, fallback: string): string {
  const cleaned = tag.trim().replace(/\s+/g, '_');
  if (!cleaned) return fallback;
  return cleaned.startsWith('@') ? cleaned : `@${cleaned}`;
}

function categoryEnvironment(category: ProductCategory): {
  settingEn: string;
  demoActionEn: string;
  problemEn: string;
} {
  switch (category) {
    case 'skincare':
      return {
        settingEn: 'modern sunlit vanity mirror corner with ceramic tray and fresh greenery',
        demoActionEn:
          'applying a smooth drop onto glowing skin, gentle patting motion showing fast absorption and dewy finish',
        problemEn: 'looking closely into mirror with slightly tired dull expression before routine',
      };
    case 'fashion':
      return {
        settingEn: 'minimalist aesthetic dressing room with full-length mirror and neutral linen curtains',
        demoActionEn:
          'styling and wearing the item effortlessly, spinning slightly to show silhouette, stitching, and practical compartments',
        problemEn: 'rummaging through cluttered outfit choices looking indecisive before leaving home',
      };
    case 'gadget':
      return {
        settingEn: 'sleek modern creator desk setup with subtle ambient LED accent and clean wooden surface',
        demoActionEn:
          'snapping, unfolding, and testing the mechanism smoothly with one hand, proving rock-solid stability',
        problemEn: 'dealing with shaky wobbly setup and tangled accessories on a messy desk',
      };
    case 'home':
      return {
        settingEn: 'bright clean modern kitchen and cozy living space with warm wood textures',
        demoActionEn:
          'operating the product smoothly in real home use, showing effortless speed and spotless practical results',
        problemEn: 'looking exhausted after doing repetitive chores manually the hard slow way',
      };
    case 'food':
      return {
        settingEn: 'aesthetic sunlit kitchen bar counter with glass tableware and natural wood accents',
        demoActionEn:
          'pouring, mixing, and taking a genuinely delighted first sip or bite with rich texture close-up',
        problemEn: 'craving a café-quality treat at home while looking at boring pricey menu options',
      };
    case 'health':
      return {
        settingEn: 'bright airy home workout corner and sunny outdoor morning terrace',
        demoActionEn:
          'using the product actively during daily wellness routine with refreshed energetic posture',
        problemEn: 'feeling sluggish mid-afternoon and struggling to stay consistent with healthy habits',
      };
    default:
      return {
        settingEn: 'clean modern lifestyle room with balanced natural daylight and uncluttered backdrop',
        demoActionEn:
          'holding and demonstrating the key product features clearly toward camera with crisp tactile detail',
        problemEn: 'showing everyday minor frustration before discovering the smarter solution',
      };
  }
}

function buildHookCopy(
  input: AffiliateFormInput,
  hook: HookFormulaPreset
): { spoken: string; onScreen: string; why: string } {
  const name = input.productName.trim() || 'Produk Ini';
  const mainBenefit = input.benefits[0] || 'hasilnya langsung kelihatan';
  const promo = input.pricePromo.trim();

  switch (hook.id) {
    case 'pain-point':
      return {
        spoken: `Stop scroll kalau kamu masih sering ribet padahal ada ${name}! Sumpah, ${mainBenefit.toLowerCase()} banget.`,
        onScreen: `MASIH RIBET?! STOP SCROLL!`,
        why: 'Menghentikan jempol audiens dengan memanggil masalah spesifik dalam 1.5 detik pertama.',
      };
    case 'curiosity-gap':
      return {
        spoken: `Jujur baru ngeh kenapa banyak banget yang borong ${name} minggu ini. Ternyata rahasianya di sini...`,
        onScreen: `PANTESAN VIRAL TERUS!`,
        why: 'Menciptakan open-loop rasa penasaran agar penonton bertahan sampai adegan demo.',
      };
    case 'social-proof':
      return {
        spoken: `Pantesan ${name} selalu ludes tiap kali restock! Pas aku coba sendiri, ${mainBenefit.toLowerCase()}.`,
        onScreen: `RESTOCK LANGSUNG LUDES?!`,
        why: 'Memicu FOMO dan validasi sosial sebelum audiens sempat skip.',
      };
    case 'shock-comparison':
      return {
        spoken: promo
          ? `Gak masuk akal sih! Kualitas kayak gini ${promo} buat ${name}, wajib banget amankan sekarang.`
          : `Gak masuk akal sih! Kualitas premium kayak gini harganya ramah banget buat ${name}.`,
        onScreen: promo ? `HARGA GILA: ${promo.toUpperCase()}` : `KUALITAS MAHAL HARGA HEMAT!`,
        why: 'Menabrakkan ekspektasi kualitas visual mewah dengan penawaran harga yang bikin kaget.',
      };
    case 'direct-demo':
    default:
      return {
        spoken: `Lihat bedanya dalam 3 detik! Ini alasan kenapa ${name} jadi favoritku tiap hari.`,
        onScreen: `LIHAT HASILNYA DALAM 3 DETIK`,
        why: 'Pembuktian visual instan tanpa basa-basi, sangat efektif untuk pembeli impulsif.',
      };
  }
}

function buildScenePrompts(
  input: AffiliateFormInput,
  mood: MoodPreset,
  editing: EditingThemePreset,
  hook: HookFormulaPreset,
  hookCopy: { spoken: string; onScreen: string }
): ScenePrompt[] {
  const tagModel = sanitizeTag(input.flowTagModel, '@Model');
  const tagProduct = sanitizeTag(input.flowTagProduct, '@Product');
  const productName = input.productName.trim() || 'the featured product';
  const modelDesc =
    input.modelDescription.trim() || 'young Indonesian creator in casual modern outfit';
  const benefits =
    input.benefits.length > 0
      ? input.benefits
      : ['kualitas premium tahan lama', 'praktis dipakai setiap hari'];
  const promo = input.pricePromo.trim();
  const platformObj = PLATFORMS.find((p) => p.id === input.platform) ?? PLATFORMS[0];
  const env = categoryEnvironment(input.category);

  const ratioHint =
    input.aspectRatio === '9:16'
      ? 'vertical 9:16 short-form video framing'
      : input.aspectRatio === '1:1'
      ? 'square 1:1 social feed framing'
      : 'widescreen 16:9 cinematic framing';

  const dialogueNote = (line: string) =>
    input.includeIndonesianDialogue
      ? ` The character speaks naturally in Indonesian with expressive lip-sync: "${line}".`
      : ' Natural expressive non-verbal acting suitable for voiceover dubbing.';

  const scene1: ScenePrompt = {
    sceneNumber: 1,
    role: 'Hook (0–3 Detik)',
    timeRange: '00:00 – 00:03',
    durationSec: 3,
    visualSummaryId: `Pembukaan stop-scroll: ${modelDesc} langsung menatap kamera sambil mengangkat ${productName} dengan ekspresi kuat (${hook.name}).`,
    voiceoverId: hookCopy.spoken,
    onScreenText: hookCopy.onScreen,
    cameraDirection: `${editing.cameraStyleEn}, close-to-medium eye-level shot`,
    lightingCue: mood.lightingId,
    sfxCue: 'Whoosh punch + pop notif di detik 0.2',
    ingredientsUsed: [tagModel, tagProduct],
    googleFlowPrompt: `${ratioHint}. ${editing.cameraStyleEn}. ${tagModel} (${modelDesc}) in a ${env.settingEn}, holding ${tagProduct} (${productName}) clearly near the foreground toward the lens. ${hook.visualCueEn}. Lighting: ${mood.lightingEn}. Mood: ${mood.atmosphereEn}. Crisp photorealistic commercial UGC texture, realistic skin and product label fidelity, 4K.${dialogueNote(hookCopy.spoken)}`,
  };

  const scene2: ScenePrompt = {
    sceneNumber: 2,
    role: 'Problem / Agitate',
    timeRange: '00:03 – 00:07',
    durationSec: 4,
    visualSummaryId: `Menunjukkan masalah umum sebelum pakai produk agar target (${input.targetAudience || 'penonton'}) merasa relate, lalu transisi ke produk.`,
    voiceoverId: `Jujur dulu tuh aku sering banget kesel karena masalah yang sama, sebelum akhirnya nemu ${productName} ini.`,
    onScreenText: 'DULU RIBET BANGET SAMPAI NEMU INI',
    cameraDirection: 'Quick push-in from medium shot to reaction detail',
    lightingCue: mood.lightingId,
    sfxCue: 'Record scratch / subtle tension swoosh',
    ingredientsUsed: [tagModel, tagProduct],
    googleFlowPrompt: `${ratioHint}. Medium candid shot of ${tagModel} (${modelDesc}) inside ${env.settingEn}, ${env.problemEn}, then quickly glancing down with relief as ${tagProduct} enters frame cleanly on the table. Lighting: ${mood.lightingEn}. Atmosphere: ${mood.atmosphereEn}. Natural fabric and surface textures, authentic motion blur, photorealistic.${dialogueNote('Dulu sering ribet banget, untung sekarang udah ada solusi praktis ini.')}`,
  };

  const benefit1 = benefits[0];
  const benefit2 = benefits[1] || benefits[0];

  const scene3: ScenePrompt = {
    sceneNumber: 3,
    role: 'Hero Demo & Keunggulan 1',
    timeRange: '00:07 – 00:13',
    durationSec: 6,
    visualSummaryId: `Close-up demonstrasi nyata ${productName}: menonjolkan keunggulan "${benefit1}".`,
    voiceoverId: `Lihat sendiri, ${benefit1}. Dipakai bentar aja langsung kerasa bedanya dan super praktis!`,
    onScreenText: `✓ ${benefit1.toUpperCase().slice(0, 42)}`,
    cameraDirection: 'Macro close-up & smooth orbit around product in use',
    lightingCue: `${mood.lightingId} dengan fokus tajam ke tekstur produk`,
    sfxCue: 'Crisp ASMR product interaction sound + sparkle chime',
    ingredientsUsed: [tagModel, tagProduct],
    googleFlowPrompt: `${ratioHint}. Smooth macro close-up transitioning from ${tagModel}'s hands interacting with ${tagProduct} (${productName}) in ${env.settingEn}, ${env.demoActionEn}. Focus sharply on ${tagProduct}'s authentic packaging, material finish, and real-world performance. Lighting: ${mood.lightingEn}. Style: ${editing.cameraStyleEn}, ${mood.atmosphereEn}, ultra-detailed 60fps clarity, crisp foley product sounds.`,
  };

  const scene4: ScenePrompt = {
    sceneNumber: 4,
    role: 'Proof & Keunggulan Tambahan',
    timeRange: '00:13 – 00:18',
    durationSec: 5,
    visualSummaryId: `Pembuktian hasil pemakaian & keunggulan kedua: "${benefit2}" dengan ekspresi puas.`,
    voiceoverId: `Apalagi ${benefit2.toLowerCase()}. Beneran worth it banget buat ${input.targetAudience || 'kamu pakai harian'}.`,
    onScreenText: `✓ ${benefit2.toUpperCase().slice(0, 42)}`,
    cameraDirection: 'Medium portrait pull-back showing confident satisfied result',
    lightingCue: mood.lightingId,
    sfxCue: 'Soft beat drop + positive chime',
    ingredientsUsed: [tagModel, tagProduct],
    googleFlowPrompt: `${ratioHint}. Confident medium portrait of ${tagModel} (${modelDesc}) smiling naturally with visible positive results while showcasing ${tagProduct} (${productName}) beside their face/hand in ${env.settingEn}. Lighting: ${mood.lightingEn}. Atmosphere: ${mood.atmosphereEn}. Smooth gimbal movement, clean commercial bokeh background, high-end affiliate UGC look.${dialogueNote(`Serius, ${benefit2.toLowerCase()}, wajib punya banget!`)}`,
  };

  const ctaLine = promo
    ? `Mumpung lagi ${promo}, langsung ${platformObj.ctaDefault.toLowerCase()}`
    : `Jangan tunggu kehabisan stok, langsung ${platformObj.ctaDefault.toLowerCase()}`;

  const scene5: ScenePrompt = {
    sceneNumber: input.sceneCount,
    role: 'CTA & Closing Promo',
    timeRange:
      input.sceneCount === 3
        ? '00:09 – 00:14'
        : input.sceneCount === 4
        ? '00:13 – 00:18'
        : '00:18 – 00:23',
    durationSec: 5,
    visualSummaryId: `Ajakan checkout mendesak: ${modelDesc} menunjuk ke bawah/kiri (arah keranjang) sambil memegang ${productName}.`,
    voiceoverId: ctaLine,
    onScreenText: promo ? `🔥 ${promo.toUpperCase()} — CHECKOUT SEKARANG!` : '👇 KLIK KERANJANG SEKARANG!',
    cameraDirection: 'Energetic slight zoom-in, model pointing toward bottom-left shopping basket area',
    lightingCue: mood.lightingId,
    sfxCue: 'Cash register / Pop CTA + upbeat ending hit',
    ingredientsUsed: [tagModel, tagProduct],
    googleFlowPrompt: `${ratioHint}. Energetic closing shot of ${tagModel} (${modelDesc}) holding ${tagProduct} (${productName}) clearly in one hand and pointing cheerfully downward toward the bottom-left corner of the frame for the shopping cart CTA. Crisp focus on both model's inviting smile and ${tagProduct}. Lighting: ${mood.lightingEn}. Atmosphere: ${mood.atmosphereEn}, ${editing.cameraStyleEn}.${dialogueNote(ctaLine)}`,
  };

  if (input.sceneCount === 3) {
    return [
      scene1,
      { ...scene3, sceneNumber: 2, timeRange: '00:03 – 00:09' },
      scene5,
    ];
  }
  if (input.sceneCount === 4) {
    return [
      scene1,
      scene3,
      { ...scene4, sceneNumber: 3, timeRange: '00:09 – 00:13' },
      scene5,
    ];
  }
  return [scene1, scene2, scene3, scene4, scene5];
}

export function generateBlueprint(
  input: AffiliateFormInput,
  variantLabel = 'Konsep Utama'
): VideoBlueprint {
  const mood = pickMood(input.moodId);
  const editingTheme = pickEditing(input.editingThemeId);
  const hookFormula = pickHook(input.hookFormulaId);
  const platformObj = PLATFORMS.find((p) => p.id === input.platform) ?? PLATFORMS[0];

  const hookCopy = buildHookCopy(input, hookFormula);
  const scenes = buildScenePrompts(input, mood, editingTheme, hookFormula, hookCopy);
  const productName = input.productName.trim() || 'Produk Pilihan';
  const benefitsText = input.benefits.slice(0, 3).map((b) => `✅ ${b}`).join('\n');

  const caption = `${hookCopy.spoken}\n\nKenapa wajib punya ${productName}?\n${benefitsText}${
    input.pricePromo ? `\n🔥 ${input.pricePromo}` : ''
  }\n\n👉 ${platformObj.ctaDefault}`;

  const cleanTag = productName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .slice(0, 2)
    .join('');

  const hashtags = [
    `#${cleanTag || 'produkviral'}`,
    '#racuntiktok',
    '#racunshopee',
    '#reviewjujur',
    '#affiliateindonesia',
    `#${input.category}viral`,
  ];

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    variantLabel,
    title: `${productName} — ${hookFormula.name}`,
    platform: input.platform,
    aspectRatio: input.aspectRatio,
    mood,
    editingTheme,
    hookFormula,
    hookSpoken: hookCopy.spoken,
    hookOnScreen: hookCopy.onScreen,
    whyItWorks: `${hookCopy.why} Dipadukan dengan nuansa ${mood.name} (${mood.bpmRange}) dan gaya potong ${editingTheme.name}.`,
    scenes,
    caption,
    hashtags,
    ctaText: platformObj.ctaDefault,
    editingGuide: {
      bpm: mood.bpmRange,
      cutTempo: editingTheme.cutPace,
      fontRecommendation: editingTheme.textStyle,
      colorGrading: mood.colorGradeNote,
      bgmVibe: editingTheme.audioDirection,
      sfxChecklist: editingTheme.editingNotesId,
    },
    generatedBy: 'smart-engine',
  };
}

export function generateBrutalBatch(
  baseInput: AffiliateFormInput,
  count: number = 6
): VideoBlueprint[] {
  const combinations: { moodId: string; editingId: string; hookId: string; label: string }[] = [
    {
      moodId: 'brutal-hardsell',
      editingId: 'fast-cut-viral',
      hookId: 'pain-point',
      label: 'Batch #1 · Brutal Fast-Cut (Pain Point)',
    },
    {
      moodId: 'ugc-curhat',
      editingId: 'ugc-handheld',
      hookId: 'curiosity-gap',
      label: 'Batch #2 · UGC Curhat Jujur (Curiosity)',
    },
    {
      moodId: 'soft-aesthetic',
      editingId: 'cinematic-broll',
      hookId: 'social-proof',
      label: 'Batch #3 · Aesthetic B-Roll (FOMO Proof)',
    },
    {
      moodId: 'problem-solution',
      editingId: 'before-after-reveal',
      hookId: 'direct-demo',
      label: 'Batch #4 · Before-After Demo (3 Detik)',
    },
    {
      moodId: 'brutal-hardsell',
      editingId: 'pov-first-person',
      hookId: 'shock-comparison',
      label: 'Batch #5 · POV Promo Shock (Hard-Sell)',
    },
    {
      moodId: 'cozy-lifestyle',
      editingId: 'asmr-sensory',
      hookId: 'curiosity-gap',
      label: 'Batch #6 · Cozy ASMR Texture (Saveable)',
    },
    {
      moodId: 'luxury-editorial',
      editingId: 'cinematic-broll',
      hookId: 'shock-comparison',
      label: 'Batch #7 · Luxury Editorial (High Value)',
    },
    {
      moodId: 'ugc-curhat',
      editingId: 'fast-cut-viral',
      hookId: 'social-proof',
      label: 'Batch #8 · Viral Restock Urgent (FYP)',
    },
  ];

  // Ensure the user's currently chosen combo is always included first if custom
  const firstCombo = {
    moodId: baseInput.moodId,
    editingId: baseInput.editingThemeId,
    hookId: baseInput.hookFormulaId,
    label: 'Batch #1 · Setting Pilihanmu',
  };

  const merged = [
    firstCombo,
    ...combinations.filter(
      (c) =>
        !(
          c.moodId === baseInput.moodId &&
          c.editingId === baseInput.editingThemeId &&
          c.hookId === baseInput.hookFormulaId
        )
    ),
  ].slice(0, count);

  return merged.map((combo, idx) =>
    generateBlueprint(
      {
        ...baseInput,
        moodId: combo.moodId,
        editingThemeId: combo.editingId,
        hookFormulaId: combo.hookId,
      },
      idx === 0 ? combo.label : combo.label.replace(/Batch #\d+/, `Batch #${idx + 1}`)
    )
  );
}

export function buildPromptPackTxt(blueprints: VideoBlueprint[], input: AffiliateFormInput): string {
  const tagModel = sanitizeTag(input.flowTagModel, '@Model');
  const tagProduct = sanitizeTag(input.flowTagProduct, '@Product');
  const lines: string[] = [
    `==========================================================`,
    `FLOW AFFILIATE STUDIO — PAKET PROMPT GOOGLE FLOW`,
    `Produk   : ${input.productName}`,
    `Platform : ${input.platform.toUpperCase()} (${input.aspectRatio})`,
    `Assets   : Upload Foto Model sebagai ${tagModel} & Foto Produk sebagai ${tagProduct}`,
    `URL Flow : https://flow.google (Mode: Ingredients to Video)`,
    `==========================================================`,
    ``,
  ];

  blueprints.forEach((bp, i) => {
    lines.push(`>>> VARIASI ${i + 1}: ${bp.variantLabel}`);
    lines.push(`Nuansa: ${bp.mood.name} | Editing: ${bp.editingTheme.name} | Hook: ${bp.hookFormula.name}`);
    lines.push(`Hook Teks Layar: ${bp.hookOnScreen}`);
    lines.push(`Hook VO: ${bp.hookSpoken}`);
    lines.push(``);
    bp.scenes.forEach((sc) => {
      lines.push(`[Scene ${sc.sceneNumber} - ${sc.role} (${sc.timeRange})]`);
      lines.push(`VO (ID): ${sc.voiceoverId}`);
      lines.push(`Teks Layar: ${sc.onScreenText}`);
      lines.push(`PROMPT GOOGLE FLOW (Paste ini):`);
      lines.push(sc.googleFlowPrompt);
      lines.push(``);
    });
    lines.push(`Caption & Hashtag:`);
    lines.push(bp.caption);
    lines.push(bp.hashtags.join(' '));
    lines.push(`----------------------------------------------------------`);
    lines.push(``);
  });

  return lines.join('\n');
}

export function buildPromptPackCsv(blueprints: VideoBlueprint[]): string {
  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const rows: string[] = [
    [
      'Variasi',
      'Nuansa',
      'Tema Editing',
      'Scene',
      'Role',
      'Waktu',
      'Voiceover (ID)',
      'Teks Layar',
      'Prompt Google Flow (Siap Paste)',
    ]
      .map(escape)
      .join(','),
  ];

  blueprints.forEach((bp) => {
    bp.scenes.forEach((sc) => {
      rows.push(
        [
          bp.variantLabel,
          bp.mood.name,
          bp.editingTheme.name,
          String(sc.sceneNumber),
          sc.role,
          sc.timeRange,
          sc.voiceoverId,
          sc.onScreenText,
          sc.googleFlowPrompt,
        ]
          .map(escape)
          .join(',')
      );
    });
  });

  return rows.join('\n');
}
