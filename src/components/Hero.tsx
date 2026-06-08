/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMPANY_PROFILE } from '../data';
import { Calendar, MapPin, Award, Building2, Flame, Landmark, Activity } from 'lucide-react';
import { motion } from 'motion/react';

// Relative path to the generated image asset
import heroImage from '../assets/images/integrated_service_station_1780900795896.png';

interface HeroProps {
  onLearnMoreClick: () => void;
}

export default function Hero({ onLearnMoreClick }: HeroProps) {
  return (
    <section id="profil" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-slate-50">
      {/* Background radial soft light decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-emerald-100/30 to-slate-200/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-green-50 to-blue-50/25 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-100/50 text-xs font-semibold tracking-wide uppercase">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Mengabdi Sejak {COMPANY_PROFILE.foundedYear} (24+ Tahun Layanan)
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 font-display tracking-tight leading-none">
              Pelayanan Ritel Energi <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-amber-500">
                Sorowako Terpadu
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl leading-relaxed font-sans">
              {COMPANY_PROFILE.aboutShort}
            </p>

            {/* Quick badges of validation */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2.5 p-3.5 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="p-2 bg-slate-50 text-emerald-600 rounded-lg">
                  <Landmark className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">SPBU Sorowako</h4>
                  <p className="text-sm font-semibold text-slate-800">{COMPANY_PROFILE.facilityId}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3.5 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="p-2 bg-slate-50 text-emerald-600 rounded-lg">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">Kualitas Mutu</h4>
                  <p className="text-sm font-semibold text-slate-800">Pertamina Pasti Pas</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3.5 bg-white rounded-xl border border-slate-100 shadow-sm col-span-2 md:col-span-1">
                <div className="p-2 bg-slate-50 text-emerald-600 rounded-lg">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">Wilayah Pelayanan</h4>
                  <p className="text-sm font-semibold text-slate-800">Kec. Nuha, Luwu Timur</p>
                </div>
              </div>
            </div>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                id="btn-interactive-proposal"
                onClick={onLearnMoreClick}
                className="w-full sm:w-auto px-7 py-4 text-center text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 font-semibold rounded-xl shadow-md shadow-emerald-700/10 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                Eksplorasi Program Modernisasi
              </button>
              <a
                href="#layanan"
                id="btn-layanan-anchor"
                className="w-full sm:w-auto px-7 py-4 text-center bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl border border-slate-200 transition-all text-sm block"
              >
                Eksplorasi Layanan BBM
              </a>
            </div>
          </div>

          {/* Right Column: Hero Mockup Design Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative group">
              {/* Image Frame Accent Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-600 via-green-500 to-amber-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-65 transition duration-1000 group-hover:duration-200 pointer-events-none" />

              {/* Real Image Card */}
              <div className="relative bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-slate-100">
                  <img
                    src={heroImage}
                    alt="Rencana Arsitektur Integrated Service Station Sorowako"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Floating badging on top of mockup */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block px-2.5 py-0.5 bg-emerald-600 text-[10px] font-bold rounded-lg uppercase tracking-wider mb-1 font-mono">
                      Visual Rendering Desain SPBU
                    </span>
                    <h3 className="text-md font-bold font-display text-white leading-tight">
                      Integrated Service Station Sorowako
                    </h3>
                  </div>
                </div>

                {/* Sub-card Modernization Detail Info */}
                <div className="pt-4 pb-2 px-3 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Standar Operasional</span>
                    <span className="text-xl font-bold font-display text-emerald-700">Pasti Pas Prima</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold block">Status Pelayanan</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full mt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Aktif 24 Jam
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* floating tiny decorative stats */}
            <div className="absolute -bottom-6 -right-3 hidden md:flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-md">
              <div className="h-10 w-10 flex items-center justify-center bg-amber-50 text-amber-600 rounded-lg">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Komitmen K3</p>
                <p className="text-xs font-bold text-slate-800">100% Zero-Incident Plan</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
