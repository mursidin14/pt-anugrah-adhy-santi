/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { COMPANY_PROFILE } from '../data';
import { Fuel, Award, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  scrollToSection: (id: string) => void;
}

export default function Footer({ scrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const links = [
    { id: 'profil', label: 'Profil' },
    { id: 'modernisasi', label: 'Modernisasi' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'nilai', label: 'Nilai Kami' },
    { id: 'komunitas', label: 'Aspirasi' },
    { id: 'kontak', label: 'Kontak' }
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 md:py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-slate-900">
          
          {/* Logo brand info */}
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-md">
                <Fuel className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                PT. AAS ENERGY
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Pengelola berlisensi penuh SPBU 74.929.47 Sorowako. Pelayanan tepercaya penyedia retail energi bagi publik Sorowako sejak 2001.
            </p>
          </div>

          {/* Nav Links Grid */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <button
                key={link.id}
                id={`footer-link-${link.id}`}
                onClick={() => scrollToSection(link.id)}
                className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Certifications and logos */}
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 text-[10px] uppercase font-mono font-bold rounded-lg text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              SIUP/NIB Valid
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 text-[10px] uppercase font-mono font-bold rounded-lg text-amber-400">
              <Award className="w-3.5 h-3.5 animate-bounce animate-duration-3000" />
              PASTI PAS!
            </div>
          </div>
        </div>

        {/* Lower row: Copyright and credit checks */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-slate-600 font-medium">
          <p className="font-mono">
            &copy; {currentYear} PT. ANUGRAH ADHI SANTHY. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan dedikasi untuk kemakmuran Sorowako Sehat &amp; Lestari</span>
            <Heart className="w-3 h-3 text-emerald-500 fill-emerald-500" />
          </div>
        </div>

      </div>
    </footer>
  );
}
