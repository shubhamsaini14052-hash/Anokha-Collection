'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface InfoModalContent {
  title: string;
  subtitle?: string;
  paragraphs: string[];
}

interface InfoModalProps {
  content: InfoModalContent | null;
  onClose: () => void;
}

export default function InfoModal({ content, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!content) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      className="fixed inset-0 z-50 bg-[#111111]/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-[#F8F6F1] border border-[#111111]/15 shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center text-[#111111] hover:text-[#B59A70] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {content.subtitle && (
          <p className="text-[11px] tracking-[0.14em] uppercase text-[#7A6443] mb-2">
            {content.subtitle}
          </p>
        )}

        <h2
          id="info-modal-title"
          className="font-serif text-2xl sm:text-3xl font-normal text-[#111111] pr-8"
        >
          {content.title}
        </h2>

        <div className="w-10 h-px bg-[#B59A70] my-4" aria-hidden="true" />

        <div className="space-y-3 text-sm leading-[1.7] text-[#252525]">
          {content.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#111111]/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#111111] text-white px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#252525] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
