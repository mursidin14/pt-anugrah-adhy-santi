/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { servicesData } from '../data';
import { Fuel, Award, Flame, ChevronDown, CheckCircle2, BadgeCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ServicesSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Fuel':
        return <Fuel className="w-7 h-7 text-emerald-600" />;
      case 'BadgeCheck':
        return <BadgeCheck className="w-7 h-7 text-amber-600" />;
      case 'Container':
        return <Flame className="w-7 h-7 text-amber-500" />;
      default:
        return <Fuel className="w-7 h-7 text-emerald-600" />;
    }
  };

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section id="layanan" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-850 rounded-full text-xs font-semibold uppercase tracking-wider border border-emerald-105/50">
            Layanan Terintegrasi SPBU 74.929.47
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Pilar Energi & Distribusi Resmi Sorowako
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm">
            Sebagai pengelola tunggal utilitas energi di jantung Sorowako, kami melayani ribuan warga dan pelaku usaha industri mikro dengan ketersediaan stok yang konsisten serta integritas pelayanan.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  isExpanded
                    ? 'border-emerald-500 ring-4 ring-emerald-500/5 shadow-md'
                    : 'border-slate-200/60 shadow-sm hover:border-slate-300'
                }`}
              >
                {/* Header Info */}
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded">
                      Distributor Resmi
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-slate-950 font-display">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Quick Feature Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <span key={idx} className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-100">
                        ✓ {feat.split(' ')[0]} {feat.split(' ')[1] || ''}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collapsible details for high informational quality */}
                <div className="bg-slate-50/50 border-t border-slate-100">
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 md:p-8 pt-4 space-y-4 border-b border-slate-100 bg-white">
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold block">Detail Pelayanan</span>
                            <p className="text-xs md:text-xs text-slate-600 leading-relaxed">
                              {service.longDescription}
                            </p>
                          </div>

                          <div className="space-y-2 pt-2">
                            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold block">Jam & Akses Operasional</span>
                            <span className="inline-block text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                              🕒 {service.availability}
                            </span>
                          </div>

                          <div className="space-y-2 pt-2">
                            <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold block">Fitur & Kepatuhan Regulasi</span>
                            <ul className="space-y-1.5">
                              {service.features.map((feat, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    id={`toggle-service-${service.id}`}
                    onClick={() => toggleExpand(service.id)}
                    className="w-full flex items-center justify-between px-6 py-4 text-xs font-semibold text-slate-700 hover:text-emerald-700 hover:bg-slate-50 transition-colors"
                  >
                    <span>{isExpanded ? "Sembunyikan Informasi" : "Lihat Spesifikasi & Jam Operasional"}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* SPBU Legal verification panel */}
        <div className="mt-16 bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Garansi Kepatuhan Hukum & Legalitas Usaha</h4>
              <p className="text-xs text-slate-500">Memiliki Izin Operasi SPBU Resmi dari PT Pertamina (Persero) & Badan Metrologi Luwu Timur.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-slate-100 text-[10px] font-bold rounded-lg text-slate-500 border border-slate-200 font-mono">
              SIUP/NIB VALID
            </span>
            <span className="px-3 py-1 bg-emerald-50 text-[10px] font-bold rounded-lg text-emerald-600 border border-emerald-200 font-mono">
              PERTAMINA VERIFIED 74.929.47
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
