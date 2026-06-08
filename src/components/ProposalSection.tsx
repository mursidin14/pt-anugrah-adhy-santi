/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { COMPANY_PROFILE, stakeholderImpacts } from '../data';
import {
  Sparkles, CheckCircle2, AlertTriangle, ArrowRight,
  ShieldCheck, ArrowUpRight, Check, Heart, Building2, Users2, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProposalSection() {
  const [activeTab, setActiveTab] = useState<string>(stakeholderImpacts[0].id);

  const comparePoints = [
    {
      feature: "Toilet & Fasilitas Sanitasi",
      conventional: "Toilet standar berbayar, kapasitas terbatas, kebersihan seadanya.",
      integrated: "Fasilitas toilet modern representatif, higienis, ramah disabilitas, dan 100% GRATIS.",
      isImproved: true
    },
    {
      feature: "Sarana Ibadah (Mushola)",
      conventional: "Sempit, letak tersembunyi, peralatan sholat minim.",
      integrated: "Mushola eksterior sejuk ber-AC dengan ventilasi hijau dan perlengkapan wudhu steril.",
      isImproved: true
    },
    {
      feature: "Dukungan Ekonomi Lokal",
      conventional: "Hanya melayani pengisian bbm tanpa interaksi UMKM.",
      integrated: "Penyediaan Galeri UMKM Sorowako gratis bagi pegiat kuliner & kerajinan lokal.",
      isImproved: true
    },
    {
      feature: "Manajemen Antrean Jalan Raya",
      conventional: "Sering terjadi antrean mengular hingga ke bahu jalan umum Sorowako.",
      integrated: "Desain pelebaran 'Queueing Bay' internal dan tanda grid pintar antrean aman.",
      isImproved: true
    },
    {
      feature: "Evolusi Energi Masa Depan",
      conventional: "Terbatas pada bahan bakar fosil cair konvensional.",
      integrated: "Uji coba awal penyiapan instalasi EV Charger (stasiun dinas kendaraan listrik).",
      isImproved: true
    },
    {
      feature: "Sistem Transaksi",
      conventional: "Mayoritas cash tunai konvensional dengan waktu tunggu lama.",
      integrated: "Pembayaran digital penuh terintegrasi (MyPertamina, QRIS, contactless debit).",
      isImproved: true
    }
  ];

  const getImpactIcon = (targetId: string) => {
    switch (targetId) {
      case 'rekanan': return <Building2 className="w-6 h-6 text-emerald-600" />;
      case 'karyawan': return <Users2 className="w-6 h-6 text-teal-600" />;
      case 'masyarakat': return <Compass className="w-6 h-6 text-amber-600" />;
      default: return <Building2 className="w-6 h-6" />;
    }
  };

  const getBackgroundColors = (targetId: string) => {
    switch (targetId) {
      case 'rekanan': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'karyawan': return 'bg-teal-50 text-teal-800 border-teal-200';
      case 'masyarakat': return 'bg-amber-50 text-amber-800 border-amber-200';
      default: return 'bg-slate-50 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="modernisasi" className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-semibold uppercase tracking-wider border border-amber-200/50">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Agenda Revitalisasi Ikonis
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Program Modernisasi SPBU<br />
            Menjadi <span className="text-emerald-700 font-display">Integrated Service Station</span>
          </h2>
          <p className="text-slate-500 leading-relaxed text-sm md:text-base">
            {COMPANY_PROFILE.revitalizationIntroduction}
          </p>
        </div>

        {/* 1. Comparison Grid Section */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-slate-800">Lompatan Layanan: Perbandingan Konsep</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-mono">Transformasi Total Pelayanan Publik Terbaik</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Side: Standard Concept */}
            <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex p-3 bg-slate-200 text-slate-700 rounded-xl">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800">Konsep SPBU Konvensional</h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">STANDAR LAYANAN LAMA</p>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Sekadar stasiun pengisian energi tanpa peningkatan fasilitas pendukung yang representatif. SPBU hanya bertindak sebagai tempat pengisian tangki bensin tanpa nilai estetik tambahan bagi kawasan Sorowako yang asri.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200 mt-6 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Antrean kendaraan di tepi bypass utama
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Sanitasi toilet berisiko kurang terpelihara
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Tanpa sumbangsih estetika ikonik kota
                </div>
              </div>
            </div>

            {/* Middle and Right: Point by Point Improvements */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="bg-emerald-700 p-6 text-white flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold font-display">Integrated Service Station (Pusat Layanan Terpadu)</h4>
                  <p className="text-xs text-emerald-100 font-mono mt-0.5">STANDAR BARU PELAYANAN ENERGI DAN SOSIAL</p>
                </div>
                <span className="px-3 py-1 bg-white/20 border border-white/20 rounded-full text-[10px] font-bold font-mono">
                  TERINTEGRASI PT. AAS
                </span>
              </div>

              <div className="divide-y divide-slate-100 px-6">
                {comparePoints.map((point, index) => (
                  <div key={index} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                    <div className="md:col-span-4 font-semibold text-slate-800 text-xs md:text-sm">
                      {point.feature}
                    </div>
                    <div className="md:col-span-3 text-slate-400 text-xs line-through italic">
                      {point.conventional}
                    </div>
                    <div className="md:col-span-5 text-emerald-700 text-xs md:text-sm font-medium flex items-start gap-1.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point.integrated}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Stakeholder Benefits: Intersecting Tabs */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-slate-800">Manfaat Menyeluruh Bagi Pemangku Kepentingan</h3>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-mono">Dampak Positif Bagi Tiga Pilar Sorowako</p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {stakeholderImpacts.map((stakeholder) => {
              const isSelected = activeTab === stakeholder.id;
              return (
                <button
                  key={stakeholder.id}
                  id={`tab-stakeholder-${stakeholder.id}`}
                  onClick={() => setActiveTab(stakeholder.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/10'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100/80 hover:text-slate-800'
                  }`}
                >
                  {getImpactIcon(stakeholder.id)}
                  <span>{stakeholder.target}</span>
                </button>
              );
            })}
          </div>

          {/* Tab contents with animated transitions */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200/50 p-6 md:p-8">
            <AnimatePresence mode="wait">
              {stakeholderImpacts.map((sh) => {
                if (sh.id !== activeTab) return null;
                const configColors = getBackgroundColors(sh.id);
                return (
                  <motion.div
                    key={sh.id}
                    id={`stakeholder-content-${sh.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-4 space-y-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase border ${configColors}`}>
                        {sh.badge}
                      </span>
                      <h4 className="text-2xl font-bold text-slate-900 font-display">
                        {sh.title}
                      </h4>
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                        Inisiatif ini dirancang agar pelayanan dari PT Anugrah Adhi Santhy senantiasa membawa kemakmuran, keteraturan, serta integritas sosial yang menyatu dengan nilai kelola masyarakat Sorowako.
                      </p>
                      
                      <div className="pt-4 border-t border-slate-200">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">Komitmen Kami</span>
                        <p className="text-xs text-slate-600 italic block mt-1">
                          &ldquo;Sinergi, Kebersamaan, & Tanggung Jawab Sosial Tanpa Henti.&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
                      {sh.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                          <div className="mt-0.5 h-5 w-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <h5 className="font-bold text-slate-800 text-xs md:text-sm">Poin Dampak #{idx + 1}</h5>
                            <p className="text-slate-600 text-xs md:text-xs leading-relaxed mt-1">{benefit}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
