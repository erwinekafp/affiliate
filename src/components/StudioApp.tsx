'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  GOOGLE_FLOW_URL,
  PLATFORMS,
  PRODUCT_CATEGORIES,
  SAMPLE_PRODUCTS,
} from '@/lib/presets';
import {
  AffiliateFormInput,
  AspectRatio,
  PlatformId,
  ProductCategory,
  VideoBlueprint,
} from '@/lib/types';
import { BlueprintViewer } from './BlueprintViewer';
import { MoodAndThemePickers } from './MoodAndThemePickers';
import {
  ExternalLink,
  Flame,
  ImagePlus,
  KeyRound,
  Layers,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
  User,
  Wand2,
  X,
} from 'lucide-react';

const DEFAULT_INPUT: AffiliateFormInput = {
  productName: 'Lumina Glow Niacinamide 10% Serum',
  category: 'skincare',
  benefits: [
    'Mencerahkan kulit kusam & bekas jerawat dalam 7 hari',
    'Tekstur ringan cepat meresap tanpa rasa lengket',
    'BPOM aman untuk kulit sensitif & busui',
  ],
  pricePromo: 'Promo Twinpack Rp 69.000 + Gratis Ongkir',
  targetAudience: 'Wanita 18–32 tahun aktif kuliah & kerja',
  modelDescription:
    'Wanita Indonesia 23 tahun kulit glowing natural, outfit casual earth tone',
  platform: 'tiktok',
  aspectRatio: '9:16',
  sceneCount: 4,
  moodId: 'soft-aesthetic',
  editingThemeId: 'fast-cut-viral',
  hookFormulaId: 'pain-point',
  flowTagModel: '@Model',
  flowTagProduct: '@Product',
  includeIndonesianDialogue: true,
};

async function resizeImageToDataUrl(file: File, maxDim = 720): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function StudioApp() {
  const [input, setInput] = useState<AffiliateFormInput>(DEFAULT_INPUT);
  const [benefitDraft, setBenefitDraft] = useState('');
  const [blueprints, setBlueprints] = useState<VideoBlueprint[]>([]);
  const [engineLabel, setEngineLabel] = useState<string>('smart-engine');
  const [loadingMode, setLoadingMode] = useState<'single' | 'brutal' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [batchCount, setBatchCount] = useState<number>(6);

  // Optional BYOK Gemini API key stored locally in user's browser
  const [showKeyModal, setShowKeyModal] = useState(false);
  const geminiKey = useSyncExternalStore(
    (cb) => {
      window.addEventListener('storage', cb);
      window.addEventListener('flow-key-change', cb);
      return () => {
        window.removeEventListener('storage', cb);
        window.removeEventListener('flow-key-change', cb);
      };
    },
    () => {
      try {
        return localStorage.getItem('flow_affiliate_gemini_key') || '';
      } catch {
        return '';
      }
    },
    () => ''
  );

  const saveGeminiKey = (val: string) => {
    try {
      if (val.trim()) {
        localStorage.setItem('flow_affiliate_gemini_key', val.trim());
      } else {
        localStorage.removeItem('flow_affiliate_gemini_key');
      }
      window.dispatchEvent(new Event('flow-key-change'));
    } catch {
      // ignore storage error
    }
  };

  const applySample = (sampleIdx: number) => {
    const s = SAMPLE_PRODUCTS[sampleIdx];
    if (!s) return;
    setInput((prev) => ({
      ...prev,
      productName: s.productName,
      category: s.category,
      benefits: [...s.benefits],
      pricePromo: s.pricePromo,
      targetAudience: s.targetAudience,
      modelDescription: s.modelDescription,
    }));
  };

  const addBenefit = () => {
    const trimmed = benefitDraft.trim();
    if (!trimmed) return;
    setInput((prev) => ({
      ...prev,
      benefits: [...prev.benefits, trimmed],
    }));
    setBenefitDraft('');
  };

  const removeBenefit = (idx: number) => {
    setInput((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== idx),
    }));
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'productImageDataUrl' | 'modelImageDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setInput((prev) => ({ ...prev, [field]: dataUrl }));
    } catch {
      setErrorMsg('Gagal membaca gambar. Gunakan format JPG, PNG, atau WEBP.');
    }
  };

  const handleGenerate = async (mode: 'single' | 'brutal') => {
    if (!input.productName.trim()) {
      setErrorMsg('Isi nama produk terlebih dahulu.');
      return;
    }

    setErrorMsg(null);
    setLoadingMode(mode);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (geminiKey.trim()) {
        headers['x-gemini-key'] = geminiKey.trim();
      }

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          input,
          mode,
          batchCount,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal merancang prompt video.');
      }

      setBlueprints(data.blueprints || []);
      setEngineLabel(data.engine || 'smart-engine');
      if (data.warning) {
        setErrorMsg(data.warning);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Terjadi kesalahan saat generate.'
      );
    } finally {
      setLoadingMode(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Flame className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-zinc-50">
                  FlowAffiliator Studio
                </h1>
                <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                  Vercel Ready
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block">
                Generator Hook, Indikator Nuansa &amp; Prompt Google Flow untuk Konten Affiliate Brutal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowKeyModal(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                geminiKey.trim()
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
              }`}
              title="Opsional: Tambahkan Gemini API Key untuk analisis visual foto produk & model"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {geminiKey.trim() ? 'Gemini Vision Aktif' : 'Mode AI Key (Opsional)'}
              </span>
            </button>

            <a
              href={GOOGLE_FLOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 hover:bg-white text-zinc-950 transition-colors"
            >
              Buka Google Flow
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* LEFT PANEL: Form Input & Presets */}
          <section className="xl:col-span-5 space-y-5">
            {/* Quick Sample Bar */}
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold text-zinc-300">
                  Isi Cepat Contoh Produk:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_PRODUCTS.map((sample, idx) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => applySample(idx)}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/80 transition-colors"
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Product Inputs */}
              <div className="space-y-3.5 pt-2 border-t border-zinc-800/80">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Nama Produk *
                  </label>
                  <input
                    type="text"
                    value={input.productName}
                    onChange={(e) =>
                      setInput((prev) => ({ ...prev, productName: e.target.value }))
                    }
                    placeholder="Contoh: Serum Niacinamide 10% Brightening"
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-sm text-zinc-100"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Kategori
                    </label>
                    <select
                      value={input.category}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          category: e.target.value as ProductCategory,
                        }))
                      }
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-xs text-zinc-100"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Harga / Promo (Opsional)
                    </label>
                    <input
                      type="text"
                      value={input.pricePromo}
                      onChange={(e) =>
                        setInput((prev) => ({ ...prev, pricePromo: e.target.value }))
                      }
                      placeholder="Contoh: Diskon 50% jadi 69rb"
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-xs text-zinc-100"
                    />
                  </div>
                </div>

                {/* Keunggulan Produk */}
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Keunggulan Utama Produk (USP)
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={benefitDraft}
                      onChange={(e) => setBenefitDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addBenefit();
                        }
                      }}
                      placeholder="Tambah keunggulan lalu tekan Enter..."
                      className="flex-1 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-1.5 text-xs text-zinc-100"
                    />
                    <button
                      type="button"
                      onClick={addBenefit}
                      className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium inline-flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {input.benefits.map((b, idx) => (
                      <div
                        key={`${b}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-zinc-950/90 border border-zinc-800/80 px-2.5 py-1.5 text-xs text-zinc-200"
                      >
                        <span className="truncate">
                          <span className="text-emerald-400 mr-1.5">✓</span>
                          {b}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeBenefit(idx)}
                          className="text-zinc-500 hover:text-rose-400 shrink-0"
                          title="Hapus keunggulan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Target & Model Description */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Target Pembeli
                    </label>
                    <input
                      type="text"
                      value={input.targetAudience}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          targetAudience: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Ibu muda, anak kuliah"
                      className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-xs text-zinc-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Platform &amp; Rasio
                    </label>
                    <div className="flex gap-1.5">
                      <select
                        value={input.platform}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            platform: e.target.value as PlatformId,
                          }))
                        }
                        className="flex-1 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-2.5 py-2 text-xs text-zinc-100"
                      >
                        {PLATFORMS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.label}
                          </option>
                        ))}
                      </select>
                      <select
                        value={input.aspectRatio}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            aspectRatio: e.target.value as AspectRatio,
                          }))
                        }
                        className="w-20 rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-2 py-2 text-xs font-mono text-amber-300"
                      >
                        <option value="9:16">9:16</option>
                        <option value="16:9">16:9</option>
                        <option value="1:1">1:1</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Model & Photo Reference Card (Google Flow Ingredients) */}
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Model &amp; Foto Referensi (Google Flow Ingredients)
                  </h3>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Deskripsi Model / Karakter
                </label>
                <input
                  type="text"
                  value={input.modelDescription}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      modelDescription: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Wanita Indonesia 24 tahun berhijab casual"
                  className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-xs text-zinc-100"
                />
              </div>

              {/* Dual Image Uploaders */}
              <div className="grid grid-cols-2 gap-3">
                {/* Foto Model */}
                <div className="rounded-xl bg-zinc-950/90 border border-dashed border-zinc-700 p-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-semibold text-sky-300 font-mono">
                      {input.flowTagModel || '@Model'}
                    </span>
                    {input.modelImageDataUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setInput((prev) => ({
                            ...prev,
                            modelImageDataUrl: undefined,
                          }))
                        }
                        className="text-zinc-500 hover:text-rose-400"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {input.modelImageDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={input.modelImageDataUrl}
                      alt="Preview Model"
                      className="w-full h-24 object-cover rounded-lg border border-zinc-800"
                    />
                  ) : (
                    <label className="h-24 flex flex-col items-center justify-center gap-1 cursor-pointer text-zinc-400 hover:text-zinc-200 transition-colors">
                      <ImagePlus className="w-5 h-5" />
                      <span className="text-[11px] text-center">
                        Upload Foto Model
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, 'modelImageDataUrl')
                        }
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Foto Produk */}
                <div className="rounded-xl bg-zinc-950/90 border border-dashed border-zinc-700 p-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-semibold text-emerald-300 font-mono">
                      {input.flowTagProduct || '@Product'}
                    </span>
                    {input.productImageDataUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setInput((prev) => ({
                            ...prev,
                            productImageDataUrl: undefined,
                          }))
                        }
                        className="text-zinc-500 hover:text-rose-400"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {input.productImageDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={input.productImageDataUrl}
                      alt="Preview Produk"
                      className="w-full h-24 object-cover rounded-lg border border-zinc-800"
                    />
                  ) : (
                    <label className="h-24 flex flex-col items-center justify-center gap-1 cursor-pointer text-zinc-400 hover:text-zinc-200 transition-colors">
                      <ImagePlus className="w-5 h-5" />
                      <span className="text-[11px] text-center">
                        Upload Foto Produk
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e, 'productImageDataUrl')
                        }
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Tag Names + Scene Count + Dialogue */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div>
                  <label className="block text-[10px] text-zinc-400 mb-1">
                    Tag Model di Flow
                  </label>
                  <input
                    type="text"
                    value={input.flowTagModel}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        flowTagModel: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs font-mono text-sky-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400 mb-1">
                    Tag Produk di Flow
                  </label>
                  <input
                    type="text"
                    value={input.flowTagProduct}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        flowTagProduct: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-xs font-mono text-emerald-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-zinc-400 mb-1">
                    Jumlah Scene
                  </label>
                  <select
                    value={input.sceneCount}
                    onChange={(e) =>
                      setInput((prev) => ({
                        ...prev,
                        sceneCount: Number(e.target.value) as 3 | 4 | 5,
                      }))
                    }
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1.5 text-xs text-zinc-100"
                  >
                    <option value={3}>3 Scene (~14s)</option>
                    <option value={4}>4 Scene (~18s)</option>
                    <option value={5}>5 Scene (~23s)</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={input.includeIndonesianDialogue}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      includeIndonesianDialogue: e.target.checked,
                    }))
                  }
                  className="rounded border-zinc-700 bg-zinc-950 text-amber-400 focus:ring-0"
                />
                <span>
                  Sisipkan dialog Bahasa Indonesia langsung ke prompt Veo 3 (lip-sync)
                </span>
              </label>
            </div>

            {/* Mood, Editing Theme & Hook Pickers */}
            <div className="rounded-2xl bg-zinc-900/70 border border-zinc-800 p-4">
              <MoodAndThemePickers
                moodId={input.moodId}
                editingThemeId={input.editingThemeId}
                hookFormulaId={input.hookFormulaId}
                onChangeMood={(moodId) =>
                  setInput((prev) => ({ ...prev, moodId }))
                }
                onChangeEditing={(editingThemeId) =>
                  setInput((prev) => ({ ...prev, editingThemeId }))
                }
                onChangeHook={(hookFormulaId) =>
                  setInput((prev) => ({ ...prev, hookFormulaId }))
                }
              />
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-3 z-20 rounded-2xl bg-zinc-950/95 backdrop-blur-md border border-zinc-800 p-3.5 shadow-2xl space-y-2.5">
              {errorMsg && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 px-3 py-2 text-xs text-rose-200">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={loadingMode !== null}
                  onClick={() => handleGenerate('single')}
                  className="w-full py-2.5 px-4 rounded-xl bg-zinc-100 hover:bg-white disabled:opacity-60 text-zinc-950 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all"
                >
                  {loadingMode === 'single' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Wand2 className="w-4 h-4" />
                  )}
                  Rancang 1 Konsep Video
                </button>

                <button
                  type="button"
                  disabled={loadingMode !== null}
                  onClick={() => handleGenerate('brutal')}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-110 disabled:opacity-60 text-zinc-950 font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/20"
                >
                  {loadingMode === 'brutal' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Layers className="w-4 h-4" />
                  )}
                  Brutal Konten ({batchCount} Variasi)
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
                <span>Jumlah variasi Mode Brutal:</span>
                <div className="flex items-center gap-1">
                  {[4, 6, 8].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setBatchCount(n)}
                      className={`px-2 py-0.5 rounded font-mono ${
                        batchCount === n
                          ? 'bg-amber-400 text-zinc-950 font-bold'
                          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                      }`}
                    >
                      {n}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT PANEL: Output Blueprints & Google Flow Bridge */}
          <section className="xl:col-span-7">
            {blueprints.length > 0 ? (
              <BlueprintViewer
                blueprints={blueprints}
                input={input}
                engineLabel={engineLabel}
              />
            ) : (
              <div className="rounded-2xl bg-zinc-900/50 border border-dashed border-zinc-800 p-6 sm:p-10 text-center space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mx-auto">
                  <Sparkles className="w-7 h-7 text-amber-400" />
                </div>

                <div className="max-w-lg mx-auto space-y-2">
                  <h2 className="text-lg sm:text-xl font-bold text-zinc-100">
                    Siap Bikin Video Affiliate Brutal di Google Flow?
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Isi detail produk &amp; upload foto referensi di panel kiri, pilih{' '}
                    <span className="text-amber-300 font-medium">Indikator Nuansa</span> &amp;{' '}
                    <span className="text-sky-300 font-medium">Tema Editing</span>, lalu klik{' '}
                    <strong className="text-zinc-200">Rancang 1 Konsep</strong> atau{' '}
                    <strong className="text-amber-300">Brutal Konten (6x Variasi)</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
                  <div className="rounded-xl bg-zinc-950/80 border border-zinc-800 p-3.5">
                    <span className="text-xs font-mono text-amber-400 font-bold">
                      STEP 01
                    </span>
                    <h3 className="text-xs font-bold text-zinc-100 mt-1">
                      Isi Produk &amp; Upload Foto
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Siapkan foto model ({input.flowTagModel}) dan foto produk ({input.flowTagProduct}) agar konsisten di semua scene.
                    </p>
                  </div>
                  <div className="rounded-xl bg-zinc-950/80 border border-zinc-800 p-3.5">
                    <span className="text-xs font-mono text-sky-400 font-bold">
                      STEP 02
                    </span>
                    <h3 className="text-xs font-bold text-zinc-100 mt-1">
                      Generate Hook &amp; Prompt
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Sistem otomatis meracik hook 3 detik, naskah VO Indonesia, panduan CapCut, &amp; prompt Google Flow.
                    </p>
                  </div>
                  <div className="rounded-xl bg-zinc-950/80 border border-zinc-800 p-3.5">
                    <span className="text-xs font-mono text-emerald-400 font-bold">
                      STEP 03
                    </span>
                    <h3 className="text-xs font-bold text-zinc-100 mt-1">
                      Paste di Google Flow
                    </h3>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      Klik &ldquo;Copy &amp; Buka Flow&rdquo;, upload foto model &amp; produk di Ingredients to Video, lalu paste prompt!
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleGenerate('brutal')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs sm:text-sm transition-colors"
                  >
                    <Flame className="w-4 h-4" />
                    Coba Generate 6 Variasi Sekarang
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Optional BYOK Gemini Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-400" />
                Gemini API Key (Opsional)
              </h3>
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Aplikasi ini sudah berjalan penuh tanpa API key memakai{' '}
              <strong className="text-zinc-200">Smart Affiliate Prompt Engine</strong>.
              Jika kamu memasukkan Gemini API Key (atau men-set{' '}
              <code className="font-mono text-amber-300">GEMINI_API_KEY</code> di Vercel),
              AI akan ikut menganalisis visual foto produk &amp; model yang kamu upload!
            </p>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1">
                API Key (disimpan lokal di browser kamu)
              </label>
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => saveGeminiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full rounded-xl bg-zinc-950 border border-zinc-800 focus:border-amber-400 focus:outline-none px-3 py-2 text-xs font-mono text-zinc-100"
              />
            </div>

            <div className="flex justify-end gap-2">
              {geminiKey && (
                <button
                  type="button"
                  onClick={() => saveGeminiKey('')}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                >
                  Hapus Key
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-zinc-950"
              >
                Simpan &amp; Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
