'use client';

import React from 'react';
import { EDITING_THEMES, HOOK_FORMULAS, MOOD_PRESETS } from '@/lib/presets';
import { Flame, Film, Sparkles, Sun, Zap } from 'lucide-react';

interface MoodAndThemePickersProps {
  moodId: string;
  editingThemeId: string;
  hookFormulaId: string;
  onChangeMood: (id: string) => void;
  onChangeEditing: (id: string) => void;
  onChangeHook: (id: string) => void;
}

export function MoodAndThemePickers({
  moodId,
  editingThemeId,
  hookFormulaId,
  onChangeMood,
  onChangeEditing,
  onChangeHook,
}: MoodAndThemePickersProps) {
  return (
    <div className="space-y-6">
      {/* 1. Indikator Nuansa (Mood & Visual Tone) */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-zinc-100">
              Indikator Nuansa & Lighting
            </h3>
          </div>
          <span className="text-[11px] text-zinc-400">
            Menentukan warna, energi & mood prompt Flow
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {MOOD_PRESETS.map((mood) => {
            const active = mood.id === moodId;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => onChangeMood(mood.id)}
                className={`text-left rounded-xl p-3 border transition-all ${
                  active
                    ? 'bg-amber-500/10 border-amber-400/70 shadow-[0_0_0_1px_rgba(251,191,36,0.3)]'
                    : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-zinc-100 leading-snug">
                    {mood.name}
                  </span>
                  <span
                    className={`shrink-0 text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      active
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-zinc-800 text-zinc-300'
                    }`}
                  >
                    {mood.badge}
                  </span>
                </div>

                <p className="text-[11px] text-zinc-400 line-clamp-2 mb-2.5">
                  {mood.tagline}
                </p>

                {/* Visual indicator bar: Color Palette + Energy Meter + BPM */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
                  <div className="flex items-center gap-1" title="Palet Warna Nuansa">
                    {mood.palette.map((hex) => (
                      <span
                        key={hex}
                        className="w-3.5 h-3.5 rounded-full border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                    <span className="text-[10px] text-zinc-500 ml-1 font-mono">
                      {mood.bpmRange}
                    </span>
                  </div>

                  <div className="flex items-center gap-1" title={`Energi ${mood.energyLevel}/10`}>
                    <Zap className="w-3 h-3 text-amber-400" />
                    <div className="w-12 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-400 to-rose-500 rounded-full"
                        style={{ width: `${mood.energyLevel * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Tema Editing Video */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-zinc-100">
              Tema Editing & Pergerakan Kamera
            </h3>
          </div>
          <span className="text-[11px] text-zinc-400">
            Mengatur tempo cut & instruksi lensa
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {EDITING_THEMES.map((theme) => {
            const active = theme.id === editingThemeId;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onChangeEditing(theme.id)}
                className={`text-left rounded-xl p-3 border transition-all ${
                  active
                    ? 'bg-sky-500/10 border-sky-400/70 shadow-[0_0_0_1px_rgba(56,189,248,0.3)]'
                    : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-zinc-100">
                    {theme.name}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 line-clamp-2 mb-2">
                  {theme.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  <span className="px-1.5 py-0.5 rounded bg-zinc-800/90 text-sky-300 font-mono">
                    {theme.cutPace}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Formula Hook Viral */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-rose-400" />
            <h3 className="text-sm font-semibold text-zinc-100">
              Formula Hook 3 Detik Pertama
            </h3>
          </div>
          <span className="text-[11px] text-zinc-400">
            Pilih sudut pandang pemancing klik
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {HOOK_FORMULAS.map((hook) => {
            const active = hook.id === hookFormulaId;
            return (
              <button
                key={hook.id}
                type="button"
                onClick={() => onChangeHook(hook.id)}
                className={`text-left rounded-xl p-2.5 border transition-all flex items-start gap-3 ${
                  active
                    ? 'bg-rose-500/10 border-rose-400/70'
                    : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <Sparkles
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    active ? 'text-rose-400' : 'text-zinc-500'
                  }`}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-zinc-100">
                      {hook.name}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      • {hook.retentionTrigger}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                    Contoh: &ldquo;{hook.exampleTemplate}&rdquo;
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
