import { NextRequest, NextResponse } from 'next/server';
import { EDITING_THEMES, HOOK_FORMULAS, MOOD_PRESETS } from '@/lib/presets';
import { generateBlueprint, generateBrutalBatch } from '@/lib/promptEngine';
import { AffiliateFormInput, VideoBlueprint } from '@/lib/types';

function extractInlineImage(dataUrl?: string): { mimeType: string; data: string } | null {
  if (!dataUrl || !dataUrl.startsWith('data:')) return null;
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      input: AffiliateFormInput;
      mode?: 'single' | 'brutal';
      batchCount?: number;
    };

    const { input, mode = 'single', batchCount = 6 } = body;

    if (!input || !input.productName?.trim()) {
      return NextResponse.json(
        { error: 'Nama produk wajib diisi.' },
        { status: 400 }
      );
    }

    const apiKey =
      req.headers.get('x-gemini-key')?.trim() || process.env.GEMINI_API_KEY?.trim();

    // If no Gemini key is provided, immediately return high-precision Smart Engine output
    if (!apiKey) {
      const blueprints =
        mode === 'brutal'
          ? generateBrutalBatch(input, batchCount)
          : [generateBlueprint(input, 'Konsep Utama (Smart Engine)')];

      return NextResponse.json({
        engine: 'smart-engine',
        blueprints,
      });
    }

    // With Gemini API Key: generate AI-enhanced Indonesian UGC hooks & Google Flow prompts
    // Also inspect uploaded product/model images via multimodal parts if present!
    const mood = MOOD_PRESETS.find((m) => m.id === input.moodId) ?? MOOD_PRESETS[0];
    const editing =
      EDITING_THEMES.find((e) => e.id === input.editingThemeId) ?? EDITING_THEMES[0];
    const hook = HOOK_FORMULAS.find((h) => h.id === input.hookFormulaId) ?? HOOK_FORMULAS[0];

    const fallbackBlueprint = generateBlueprint(input, 'Konsep Utama (AI Enhanced)');

    const tagModel = input.flowTagModel?.trim() || '@Model';
    const tagProduct = input.flowTagProduct?.trim() || '@Product';

    const promptText = `You are an elite Indonesian TikTok/Shopee affiliate creative director and Google Flow (Veo 3 Ingredients-to-Video) prompt engineer.
Analyze the user's product details (and attached product/model reference images if provided) and generate a high-converting affiliate video blueprint in JSON.

INPUT:
- Product Name: ${input.productName}
- Category: ${input.category}
- Benefits: ${input.benefits.join(' | ')}
- Price/Promo: ${input.pricePromo || 'N/A'}
- Target Audience: ${input.targetAudience || 'Pembeli online Indonesia'}
- Model Description: ${input.modelDescription || 'Creator Indonesia'}
- Platform: ${input.platform}
- Aspect Ratio: ${input.aspectRatio}
- Scene Count: ${input.sceneCount}
- Mood Indicator: ${mood.name} (${mood.lightingEn}, ${mood.atmosphereEn})
- Editing Theme: ${editing.name} (${editing.cameraStyleEn}, pace ${editing.cutPace})
- Hook Formula: ${hook.name} (${hook.angle})
- Google Flow Ingredient Tags: Model = ${tagModel}, Product = ${tagProduct}
- Include Indonesian Dialogue in Veo prompt: ${input.includeIndonesianDialogue ? 'YES' : 'NO'}

RULES:
1. All voiceoverId, onScreenText, visualSummaryId, hookSpoken, hookOnScreen, whyItWorks, and caption MUST be natural, punchy conversational Indonesian (bahasa gaul affiliate sopan yang natural seperti "jujur", "sumpah", "mumpung promo").
2. Every scene's googleFlowPrompt MUST be in vivid cinematic English optimized for Google Flow "Ingredients to Video" mode, explicitly referencing ${tagModel} and ${tagProduct}, describing exact camera movement, action, lighting (${mood.lightingEn}), and visual details observed from the uploaded photos if any.
3. Return ONLY valid JSON matching this schema:
{
  "hookSpoken": "string",
  "hookOnScreen": "string",
  "whyItWorks": "string",
  "caption": "string",
  "hashtags": ["#tag1", "#tag2"],
  "scenes": [
    {
      "sceneNumber": 1,
      "role": "string",
      "timeRange": "00:00 - 00:03",
      "durationSec": 3,
      "visualSummaryId": "string",
      "voiceoverId": "string",
      "onScreenText": "string",
      "cameraDirection": "string",
      "lightingCue": "string",
      "sfxCue": "string",
      "googleFlowPrompt": "string"
    }
  ]
}`;

    const parts: Array<{ text: string } | { inline_data: { mime_type: string; data: string } }> = [
      { text: promptText },
    ];

    const productImg = extractInlineImage(input.productImageDataUrl);
    if (productImg) {
      parts.push({ text: `Reference image for ${tagProduct}:` });
      parts.push({ inline_data: { mime_type: productImg.mimeType, data: productImg.data } });
    }

    const modelImg = extractInlineImage(input.modelImageDataUrl);
    if (modelImg) {
      parts.push({ text: `Reference image for ${tagModel}:` });
      parts.push({ inline_data: { mime_type: modelImg.mimeType, data: modelImg.data } });
    }

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.85,
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      // Graceful fallback to Smart Engine if Gemini key invalid or quota exceeded
      const blueprints =
        mode === 'brutal'
          ? generateBrutalBatch(input, batchCount)
          : [fallbackBlueprint];

      return NextResponse.json({
        engine: 'smart-engine-fallback',
        warning: `Gemini API mengembalikan status ${geminiRes.status}, menggunakan Smart Engine bawaan.`,
        blueprints,
      });
    }

    const geminiJson = await geminiRes.json();
    const rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text;
    const parsed = rawText ? JSON.parse(rawText) : null;

    if (!parsed || !Array.isArray(parsed.scenes)) {
      const blueprints =
        mode === 'brutal'
          ? generateBrutalBatch(input, batchCount)
          : [fallbackBlueprint];
      return NextResponse.json({ engine: 'smart-engine-fallback', blueprints });
    }

    const aiBlueprint: VideoBlueprint = {
      ...fallbackBlueprint,
      variantLabel: mode === 'brutal' ? 'Batch #1 · AI Vision Director' : 'AI Vision Director',
      hookSpoken: parsed.hookSpoken || fallbackBlueprint.hookSpoken,
      hookOnScreen: parsed.hookOnScreen || fallbackBlueprint.hookOnScreen,
      whyItWorks: parsed.whyItWorks || fallbackBlueprint.whyItWorks,
      caption: parsed.caption || fallbackBlueprint.caption,
      hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : fallbackBlueprint.hashtags,
      scenes: parsed.scenes.map((sc: Record<string, unknown>, idx: number) => ({
        sceneNumber: Number(sc.sceneNumber) || idx + 1,
        role: String(sc.role || `Scene ${idx + 1}`),
        timeRange: String(sc.timeRange || ''),
        durationSec: Number(sc.durationSec) || 4,
        visualSummaryId: String(sc.visualSummaryId || ''),
        voiceoverId: String(sc.voiceoverId || ''),
        onScreenText: String(sc.onScreenText || ''),
        cameraDirection: String(sc.cameraDirection || ''),
        lightingCue: String(sc.lightingCue || mood.lightingId),
        sfxCue: String(sc.sfxCue || ''),
        ingredientsUsed: [tagModel, tagProduct],
        googleFlowPrompt: String(sc.googleFlowPrompt || ''),
      })),
      generatedBy: 'gemini-ai',
    };

    if (mode === 'brutal') {
      const batchRest = generateBrutalBatch(input, batchCount).slice(1);
      return NextResponse.json({
        engine: 'gemini-ai+batch',
        blueprints: [aiBlueprint, ...batchRest],
      });
    }

    return NextResponse.json({
      engine: 'gemini-ai',
      blueprints: [aiBlueprint],
    });
  } catch (err) {
    console.error('Generate error:', err);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat merancang prompt.' },
      { status: 500 }
    );
  }
}
