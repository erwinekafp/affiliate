'use client';

import React, { useMemo, useState } from 'react';
import { GOOGLE_FLOW_LABS_URL, GOOGLE_FLOW_URL } from '@/lib/presets';
import { buildPromptPackCsv, buildPromptPackTxt } from '@/lib/promptEngine';
import { AffiliateFormInput, VideoBlueprint } from '@/lib/types';
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Film,
  Flame,
  Hash,
  Image as ImageIcon,
  Mic,
  Music2,
  Palette,
  Scissors,
  Sparkles,
  Type,
  Video,
} from 'lucide-react';

interface BlueprintViewerProps {
  blueprints: VideoBlueprint[];
  input: AffiliateFormInput;
  engineLabel: string;
}

export function BlueprintViewer({
  blueprints,
  input,
  engineLabel,
}: BlueprintViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [doneScenes, setDoneScenes] = useState<Record<string, boolean>>({});

  const safeIndex = selectedIndex < blueprints.length ? selectedIndex : 0;
  const activeBp = blueprints[safeIndex];

  const totalScenes = useMemo(
    () => blueprints.reduce((sum, bp) => sum + bp.scenes.length, 0),
    [blueprints]
  );

  const completedCount = useMemo(
    () => Object.values(doneScenes).filter(Boolean).length,
    [doneScenes]
  );

  if (!activeBp) return null;

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const copyAndOpenFlow = async (prompt: string, key: string) => {
    await copyText(prompt, key);
    window.open(GOOGLE_FLOW_URL, '_blank', 'noopener,noreferrer');
  };

  const toggleSceneDone = (sceneKey: string) => {
    setDoneScenes((prev) => ({
      ...prev,
      [sceneKey]: !prev[sceneKey],
    }));
  };

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const slugName =
    input.productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'affiliate-pack';

  const tagModel = input.flowTagModel.trim() || '@Model';
  const tagProduct = input.flowTagProduct.trim() || '@Product';

  return (
    <div className="space-y-5">
      {/* Header & Brutal Konten Progress Bar */}
      <div className="rounded-2xl bg-zinc-900/90 border border-zinc-800 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-3 h-3" />
                {engineLabel === 'gemini-ai' || engineLabel === 'gemini-ai+batch'
                  ? 'Gemini AI Vision Director'
                  : 'Smart Affiliate Prompt Engine'}
              </span>
              <span className="text-xs text-zinc-400">
                {blueprints.length} variasi • {totalScenes} scene prompt
              </span>
            </div>
            <h2 className="text-lg font-bold text-zinc-50 mt-1">
              {activeBp.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                downloadFile(
                  buildPromptPackTxt(blueprints, input),
                  `${slugName}-google-flow-prompts.txt`,
                  'text/plain;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Export .TXT
            </button>
            <button
              type="button"
              onClick={() =>
                downloadFile(
                  buildPromptPackCsv(blueprints),
                  `${slugName}-brutal-batch.csv`,
                  'text/csv;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              Export .CSV
            </button>
            <a
              href={GOOGLE_FLOW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-zinc-950 transition-colors"
            >
              <Video className="w-3.5 h-3.5" />
              Buka Google Flow
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Batch Switcher (especially helpful in Brutal Konten Mode) */}
        {blueprints.length > 1 && (
          <div className="mt-4 pt-3 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                Antrean Variasi Brutal Konten
              </span>
              <span className="text-[11px] text-zinc-400 font-mono">
                Progres Render Flow: {completedCount}/{totalScenes} scene
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {blueprints.map((bp, idx) => {
                const isActive = idx === safeIndex;
                const bpDoneCount = bp.scenes.filter(
                  (sc) => doneScenes[`${bp.id}-${sc.sceneNumber}`]
                ).length;
                const allDone = bpDoneCount === bp.scenes.length;

                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 border ${
                      isActive
                        ? 'bg-amber-400 text-zinc-950 border-amber-300 font-semibold'
                        : allDone
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-zinc-950/70 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <span>{bp.variantLabel}</span>
                    {bpDoneCount > 0 && (
                      <span className="text-[10px] opacity-80 font-mono">
                        ({bpDoneCount}/{bp.scenes.length})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Google Flow Bridge Card: Reference Assets & Paste Guide */}
      <div className="rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-amber-950/20 border border-amber-500/30 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Jembatan Langsung Google Flow (Ingredients to Video)
              </span>
            </div>
            <ol className="text-xs text-zinc-300 space-y-1 list-decimal list-inside">
              <li>
                Klik <strong className="text-zinc-100">Copy &amp; Buka Flow</strong> di salah satu scene di bawah (membuka{' '}
                <a
                  href={GOOGLE_FLOW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-amber-300 hover:text-amber-200"
                >
                  flow.google
                </a>{' '}
                atau{' '}
                <a
                  href={GOOGLE_FLOW_LABS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-zinc-300 hover:text-white"
                >
                  labs.google/fx/tools/flow
                </a>
                ).
              </li>
              <li>
                Pilih mode <strong className="text-zinc-100">Ingredients to Video</strong> (Veo 3) &amp; rasio{' '}
                <span className="font-mono text-amber-300">{activeBp.aspectRatio}</span>.
              </li>
              <li>
                Upload foto referensi <span className="font-mono text-sky-300">{tagModel}</span> &amp;{' '}
                <span className="font-mono text-emerald-300">{tagProduct}</span> ke kotak Ingredients, lalu <strong className="text-zinc-100">Paste Prompt</strong>!
              </li>
            </ol>
          </div>

          {/* Visual Thumbnails of Uploaded Ingredients */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-20 rounded-xl bg-zinc-950 border border-zinc-800 p-1.5 text-center">
              <div className="h-14 rounded-lg bg-zinc-900 overflow-hidden flex items-center justify-center">
                {input.modelImageDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={input.modelImageDataUrl}
                    alt="Foto Model"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-5 h-5 text-zinc-600" />
                )}
              </div>
              <span className="block text-[10px] font-mono text-sky-300 mt-1 truncate">
                {tagModel}
              </span>
            </div>

            <div className="w-20 rounded-xl bg-zinc-950 border border-zinc-800 p-1.5 text-center">
              <div className="h-14 rounded-lg bg-zinc-900 overflow-hidden flex items-center justify-center">
                {input.productImageDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={input.productImageDataUrl}
                    alt="Foto Produk"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImageIcon className="w-5 h-5 text-zinc-600" />
                )}
              </div>
              <span className="block text-[10px] font-mono text-emerald-300 mt-1 truncate">
                {tagProduct}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hook & Strategy Highlight */}
      <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-bold text-zinc-100">
              Strategi Hook: {activeBp.hookFormula.name}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-amber-300">
              Nuansa: {activeBp.mood.name}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-sky-300">
              Editing: {activeBp.editingTheme.name}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-zinc-950/80 border border-zinc-800/80 p-3">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1">
              <Mic className="w-3 h-3 text-rose-400" /> Hook Voiceover (0–3 Detik)
            </span>
            <p className="text-sm font-medium text-zinc-100 mt-1">
              &ldquo;{activeBp.hookSpoken}&rdquo;
            </p>
          </div>
          <div className="rounded-xl bg-zinc-950/80 border border-zinc-800/80 p-3">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 flex items-center gap-1">
              <Type className="w-3 h-3 text-amber-400" /> Hook Teks Layar (CapCut)
            </span>
            <p className="text-sm font-extrabold tracking-wide text-amber-300 mt-1">
              {activeBp.hookOnScreen}
            </p>
          </div>
        </div>

        <p className="text-xs text-zinc-400">
          <strong className="text-zinc-200">Kenapa formula ini ampuh:</strong>{' '}
          {activeBp.whyItWorks}
        </p>
      </div>

      {/* Scene-by-Scene Prompts */}
      <div className="space-y-3.5">
        {activeBp.scenes.map((scene) => {
          const sceneKey = `${activeBp.id}-${scene.sceneNumber}`;
          const isDone = Boolean(doneScenes[sceneKey]);
          const isCopied = copiedKey === sceneKey;

          return (
            <div
              key={sceneKey}
              className={`rounded-2xl border p-4 transition-all ${
                isDone
                  ? 'bg-emerald-950/15 border-emerald-500/40'
                  : 'bg-zinc-900/80 border-zinc-800'
              }`}
            >
              {/* Scene Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-amber-400/15 border border-amber-400/40 text-amber-300 font-mono text-xs font-bold flex items-center justify-center">
                    {scene.sceneNumber}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-100">
                      {scene.role}
                    </h4>
                    <span className="text-[11px] text-zinc-400 font-mono">
                      {scene.timeRange} ({scene.durationSec}s) •{' '}
                      {scene.ingredientsUsed.join(' + ')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleSceneDone(sceneKey)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isDone ? 'Selesai di Flow' : 'Tandai Selesai'}
                </button>
              </div>

              {/* Indonesian Script & Direction */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-3 text-xs">
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-2.5">
                  <span className="text-[10px] text-zinc-500 uppercase font-semibold block mb-1">
                    Aksi Visual
                  </span>
                  <p className="text-zinc-300 leading-relaxed">
                    {scene.visualSummaryId}
                  </p>
                </div>
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-2.5">
                  <span className="text-[10px] text-zinc-500 uppercase font-semibold block mb-1">
                    Naskah VO / Dialog
                  </span>
                  <p className="text-zinc-100 font-medium leading-relaxed">
                    &ldquo;{scene.voiceoverId}&rdquo;
                  </p>
                </div>
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-2.5 space-y-1.5">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-semibold block">
                      Teks Layar
                    </span>
                    <span className="text-amber-300 font-bold">
                      {scene.onScreenText}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    <span className="text-zinc-500">SFX:</span> {scene.sfxCue}
                  </div>
                </div>
              </div>

              {/* Ready-to-Paste Google Flow Prompt */}
              <div className="rounded-xl bg-zinc-950 border border-zinc-700/80 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-sky-300 flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" />
                    Prompt Google Flow (Siap Paste)
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyText(scene.googleFlowPrompt, sceneKey)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Tersalin!
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="w-3.5 h-3.5" />
                          Copy Prompt
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyAndOpenFlow(scene.googleFlowPrompt, sceneKey)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-zinc-950 transition-colors"
                    >
                      Copy &amp; Buka Flow
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <p className="font-mono text-xs text-zinc-200 leading-relaxed select-all">
                  {scene.googleFlowPrompt}
                </p>

                <div className="mt-2 pt-2 border-t border-zinc-800/80 flex flex-wrap gap-3 text-[11px] text-zinc-400">
                  <span>
                    <strong className="text-zinc-300">Kamera:</strong>{' '}
                    {scene.cameraDirection}
                  </span>
                  <span>
                    <strong className="text-zinc-300">Lighting:</strong>{' '}
                    {scene.lightingCue}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editing Guide & Caption Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Panduan Editing Video */}
        <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Scissors className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-zinc-100">
              Panduan Editing ({activeBp.editingTheme.name})
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-zinc-950/70 p-2.5 border border-zinc-800/70">
              <span className="text-[10px] text-zinc-500 block">Tempo Cut</span>
              <span className="text-zinc-200 font-medium">
                {activeBp.editingGuide.cutTempo}
              </span>
            </div>
            <div className="rounded-lg bg-zinc-950/70 p-2.5 border border-zinc-800/70">
              <span className="text-[10px] text-zinc-500 block">Ritme BPM</span>
              <span className="text-zinc-200 font-medium">
                {activeBp.editingGuide.bpm}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <Palette className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-zinc-400 font-semibold">Color Grading: </span>
                <span className="text-zinc-200">
                  {activeBp.editingGuide.colorGrading}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Music2 className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-zinc-400 font-semibold">Audio &amp; BGM: </span>
                <span className="text-zinc-200">
                  {activeBp.editingGuide.bgmVibe}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Type className="w-3.5 h-3.5 text-sky-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-zinc-400 font-semibold">Tip CapCut: </span>
                <span className="text-zinc-200">
                  {activeBp.editingTheme.capcutPresetTip}
                </span>
              </div>
            </div>
          </div>

          <ul className="space-y-1 pt-2 border-t border-zinc-800 text-xs text-zinc-300">
            {activeBp.editingGuide.sfxChecklist.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="text-emerald-400">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Caption & Hashtag Siap Posting */}
        <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-4 flex flex-col justify-between space-y-3">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Hash className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-zinc-100">
                  Caption &amp; Hashtag Siap Upload
                </h3>
              </div>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    `${activeBp.caption}\n\n${activeBp.hashtags.join(' ')}`,
                    `caption-${activeBp.id}`
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-100 transition-colors"
              >
                {copiedKey === `caption-${activeBp.id}` ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="w-3.5 h-3.5" />
                    Copy Caption
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl bg-zinc-950/80 border border-zinc-800 p-3 text-xs text-zinc-200 whitespace-pre-line leading-relaxed">
              {activeBp.caption}
              <div className="mt-2.5 text-sky-400 font-medium">
                {activeBp.hashtags.join(' ')}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-2.5 text-[11px] text-amber-200">
            <strong>Pro Tip Brutal Konten:</strong> Upload 1 video dengan{' '}
            <em>hook berbeda</em> setiap 3–4 jam. Gunakan tab variasi batch di atas
            untuk render cepat di Google Flow tanpa perlu ngetik ulang prompt.
          </div>
        </div>
      </div>
    </div>
  );
}
