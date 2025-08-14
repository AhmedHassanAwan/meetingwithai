'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import Image from 'next/image';

// Types
interface Section {
  title: string;
  bullets: string[];
}

interface TranscriptionItem {
  name: string;
  time: string;
  text: string;
  highlight?: string;
}

type Feature =
  | {
      type: 'list';
      title: string;
      description: string;
      icon?: LucideIcon;
      sections: Section[];
    }
  | {
      type: 'transcription';
      title: string;
      description: string;
      icon?: LucideIcon;
      controls: { icon: LucideIcon }[];
      time: string;
      transcription: TranscriptionItem[];
    }
  | {
      type: 'videos';
      title: string;
      description: string;
      icon?: LucideIcon;
      videos: string[];
      controls: { icon: LucideIcon }[];
      time: string;
    };

// Controls Bar
const ControlsBar: React.FC<{ controls: { icon: LucideIcon }[]; time?: string }> = ({
  controls,
  time,
}) => (
  <div className="flex items-center gap-4 p-4 rounded-xl mb-6 bg-white/10 backdrop-blur-md border border-neutral-200 dark:border-neutral-700">
    {controls.map((control, idx) => {
      const Icon = control.icon;
      return (
        <div
          key={idx}
          className="w-14 h-14 flex items-center justify-center rounded-full 
                     bg-gradient-to-br from-pink-500 to-blue-500 shadow-md hover:shadow-lg transition-shadow"
        >
          <Icon className="w-8 h-8 text-white" />
        </div>
      );
    })}
    {time && (
      <span className="text-lg text-neutral-700 dark:text-neutral-300 ml-auto">{time}</span>
    )}
  </div>
);

// Main Card
const CapabilitiesCard: React.FC<Feature> = ({
  title,
  description,
  type,
  icon: HeaderIcon,
  ...rest
}) => {
  return (
    <div
      className="
        w-full max-w-[700px] rounded-2xl
        shadow-lg hover:shadow-xl transition-all
        border border-neutral-200 dark:border-neutral-700
        bg-white dark:bg-neutral-900
      "
    >
      <div className="p-8 rounded-2xl">
        {/* Header */}
        <div className="grid grid-cols-[auto_1fr] gap-4 mb-6 border-b border-neutral-200 dark:border-neutral-700 pb-3">
          {HeaderIcon && (
            <div className="relative w-14 h-14 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-500 to-blue-500 blur-lg opacity-75"></span>
              <HeaderIcon className="w-12 h-12 relative z-10 text-white" />
            </div>
          )}
          <h3 className="text-3xl font-bold text-neutral-900 dark:text-white self-center">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-lg text-neutral-700 dark:text-neutral-300 mb-8 leading-relaxed">
          {description}
        </p>

        {/* List Feature */}
        {type === 'list' && 'sections' in rest && (
          <div className="space-y-8">
            {rest.sections.map((section, idx) => (
              <div
                key={idx}
                className="rounded-xl p-6 border border-neutral-200 dark:border-neutral-700 
                           bg-neutral-50 dark:bg-neutral-800 transition hover:border-pink-400/40"
              >
                <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-2 text-neutral-700 dark:text-neutral-200 list-disc list-inside">
                  {section.bullets.map((bullet, bidx) => (
                    <li
                      key={bidx}
                      className="leading-relaxed rounded-lg p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Transcription Feature */}
        {type === 'transcription' && 'transcription' in rest && (
          <div className="space-y-6">
            {rest.controls?.length > 0 && (
              <ControlsBar controls={rest.controls} time={rest.time} />
            )}
            {rest.transcription.map((t, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-700 
                           bg-neutral-50 dark:bg-neutral-800"
              >
                <div className="flex justify-between text-lg text-neutral-900 dark:text-white font-medium">
                  <span>{t.name}</span>
                  <span>{t.time}</span>
                </div>
                <p className="text-neutral-700 dark:text-neutral-200 text-base mt-2">
                  {t.highlight
                    ? t.text.split(new RegExp(`(${t.highlight})`, 'gi')).map((part, i) =>
                        part.toLowerCase() === t.highlight!.toLowerCase() ? (
                          <span key={i} className="bg-pink-500 text-white px-1 rounded">
                            {part}
                          </span>
                        ) : (
                          <React.Fragment key={i}>{part}</React.Fragment>
                        )
                      )
                    : t.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Videos Feature */}
        {type === 'videos' && 'videos' in rest && (
          <div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {rest.videos.map((src, idx) => (
                <Image
                  key={idx}
                  src={src}
                  alt={`Video ${idx + 1}`}
                  width={350}
                  height={200}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-700 object-cover"
                />
              ))}
            </div>
            {rest.controls?.length > 0 && (
              <ControlsBar controls={rest.controls} time={rest.time} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CapabilitiesCard;
