export type PlatformId = 'tiktok' | 'shopee' | 'reels' | 'shorts';

export type AspectRatio = '9:16' | '16:9' | '1:1';

export type ProductCategory =
  | 'skincare'
  | 'fashion'
  | 'gadget'
  | 'home'
  | 'food'
  | 'health'
  | 'other';

export interface MoodPreset {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  energyLevel: number; // 1-10
  bpmRange: string;
  palette: [string, string, string];
  lightingEn: string;
  lightingId: string;
  atmosphereEn: string;
  colorGradeNote: string;
  bestFor: string[];
}

export interface EditingThemePreset {
  id: string;
  name: string;
  tagline: string;
  cutPace: string;
  transitionStyle: string;
  textStyle: string;
  audioDirection: string;
  cameraStyleEn: string;
  editingNotesId: string[];
  capcutPresetTip: string;
}

export interface HookFormulaPreset {
  id: string;
  name: string;
  angle: string;
  exampleTemplate: string;
  visualCueEn: string;
  retentionTrigger: string;
}

export interface AffiliateFormInput {
  productName: string;
  category: ProductCategory;
  benefits: string[];
  pricePromo: string;
  targetAudience: string;
  modelDescription: string;
  platform: PlatformId;
  aspectRatio: AspectRatio;
  sceneCount: 3 | 4 | 5;
  moodId: string;
  editingThemeId: string;
  hookFormulaId: string;
  flowTagModel: string;
  flowTagProduct: string;
  includeIndonesianDialogue: boolean;
  productImageDataUrl?: string;
  modelImageDataUrl?: string;
}

export interface ScenePrompt {
  sceneNumber: number;
  role: string;
  timeRange: string;
  durationSec: number;
  visualSummaryId: string;
  voiceoverId: string;
  onScreenText: string;
  cameraDirection: string;
  lightingCue: string;
  sfxCue: string;
  ingredientsUsed: string[];
  googleFlowPrompt: string;
}

export interface VideoBlueprint {
  id: string;
  variantLabel: string;
  title: string;
  platform: PlatformId;
  aspectRatio: AspectRatio;
  mood: MoodPreset;
  editingTheme: EditingThemePreset;
  hookFormula: HookFormulaPreset;
  hookSpoken: string;
  hookOnScreen: string;
  whyItWorks: string;
  scenes: ScenePrompt[];
  caption: string;
  hashtags: string[];
  ctaText: string;
  editingGuide: {
    bpm: string;
    cutTempo: string;
    fontRecommendation: string;
    colorGrading: string;
    bgmVibe: string;
    sfxChecklist: string[];
  };
  generatedBy: 'smart-engine' | 'gemini-ai';
}
