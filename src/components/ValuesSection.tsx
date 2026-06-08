/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { corporateValues } from '../data';
import { ShieldCheck, Award, HeartHandshake, Zap, Users, ArrowUpRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ValuesSection() {
  const [activeValueId, setActiveValueId] = useState<string>(corporateValues[0].id);

  const getValueIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className={className} />;
      case 'Award': return <Award className={className} />;
      case 'HeartHandshake': return <HeartHandshake className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Users': return <Users className={className} />;
      default: return <ShieldCheck className={className} />;
    }
  };

  const activeValue = corporateValues.find(v => v.id === activeValueId) || corporateValues[0];

  return (
    <section id="nilai" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-semibold uppercase tracking-wider border border-amber-200/50">
            Karakter Bisnis & Integritas Kami
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            5 Pilar Budaya Perusahaan
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Sebagai mitra strategis PT Vale Indonesia selama lebih dari 24 tahun, profesionalitas kami ditopang oleh fondasi etos kerja yang kuat, patuh hukum, dan mengutamakan kesejahteraan lokal.
          </p>
        </div>

        {/* Dynamic Multi-column interaction layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-12">
          
          {/* Left Side: Interactive selector rows */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
            {corporateValues.map((val) => {
              const isActive = val.id === activeValueId;
              return (
                <button
                  key={val.id}
                  id={`value-btn-${val.id}`}
                  onClick={() => setActiveValueId(val.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 cursor-pointer relative ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-900/10'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/50'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl shrink-0 transition-colors ${
                    isActive ? 'bg-emerald-600 text-white' : 'bg-white text-slate-750 border border-slate-200'
                  }`}>
                    {getValueIcon(val.iconName, "w-5 h-5")}
                  </div>
                  <div className="grow">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm md:text-base font-display block leading-tight">{val.title}</span>
                      <span className={`text-[10px] font-semibold tracking-wider font-mono block ${
                        isActive ? 'text-emerald-400' : 'text-slate-400'
                      }`}>
                        {val.englishTitle}
                      </span>
                    </div>
                    <span className={`text-xs block mt-1 line-clamp-1 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}>
                      {val.description}
                    </span>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="arrow-nav-indicator"
                      className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rotate-45 rounded-sm hidden lg:block"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Side: Showcase Panel for selected Value */}
          <div className="lg:col-span-7 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200/50 flex flex-col justify-between relative overflow-hidden">
            {/* Background absolute decor symbol matching the asset */}
            <div className="absolute right-4 bottom-4 text-emerald-600/5 pointer-events-none -z-10 select-none">
              {getValueIcon(activeValue.iconName, "w-64 h-64")}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeValue.id}
                id={`value-panel-content-${activeValue.id}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-inner">
                    {getValueIcon(activeValue.iconName, "w-7 h-7")}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 font-display">
                      Pilar {activeValue.title}
                    </h3>
                    <span className="text-xs uppercase tracking-widest font-mono text-emerald-700 font-bold">
                      Eksekusi Nyata Budaya &bull; {activeValue.englishTitle}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed border-l-4 border-emerald-600 pl-4">
                    &ldquo;{activeValue.description}&rdquo;
                  </p>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-sans">
                    {activeValue.longDescription}
                  </p>
                </div>

                {/* Practical examples proof of execution points */}
                <div className="pt-6 border-t border-slate-200">
                  <h4 className="text-[11px] uppercase tracking-widest font-mono text-slate-400 font-bold mb-3 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Bentuk Nyata Kepatuhan Lapangan
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Laporan Keuangan Diaudit berkala
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Pelatihan K3 standar Migas Pertamina
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Audit Takaran Nozzle Tangki berkala
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Penanganan Keluhan 1x24 Jam Responsif
                    </li>
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 mt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
              <span>Sistem Budaya PT AAS</span>
              <span className="font-mono uppercase tracking-widest font-semibold text-emerald-600">Terbuka · Tepercaya</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
