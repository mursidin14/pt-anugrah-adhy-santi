/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { COMPANY_PROFILE } from '../data';
import { Mail, Phone, MapPin, Send, HelpCircle, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Proposal Kerjasama Tenur');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currErrors: string[] = [];

    if (!name.trim()) currErrors.push('Nama belum diisi');
    if (!email.trim() || !email.includes('@')) currErrors.push('Email tidak valid');
    if (!message.trim()) currErrors.push('Isi pesan tidak boleh kosong');

    if (currErrors.length > 0) {
      setErrors(currErrors);
      return;
    }

    setErrors([]);
    const savedInquiries = localStorage.getItem('aas_inquiries') || '[]';
    let parsed = [];
    try {
      parsed = JSON.parse(savedInquiries);
    } catch (err) {
      parsed = [];
    }

    const payload = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      subject,
      message,
      timestamp: new Date().toISOString()
    };

    parsed.push(payload);
    localStorage.setItem('aas_inquiries', JSON.stringify(parsed));

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <section id="kontak" className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-850 rounded-full text-xs font-semibold uppercase tracking-wider border border-emerald-100">
            Hubungi Manajemen PT AAS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Hubungi Kantor Representatif Kami
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
            Apakah Anda perwakilan manajemen dari PT Vale Indonesia, mitra usaha Pertamina, atau warga yang ingin memberikan sumbang saran konstruktif? Tim manajemen kami siap merespons secara profesional.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Corporate Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-display">Hubungi Kantor Pusat & Operasional</h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">PT ANUGRAH ADHI SANTHY</p>
              </div>

              {/* Coordinate block list */}
              <div className="space-y-4">
                {/* 1. Address card */}
                <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-150 shadow-xs">
                  <div className="p-3 bg-slate-50 text-emerald-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Kecamatan Nuha, Luwu Timur</h4>
                    <p className="text-xs md:text-sm font-semibold text-slate-800 leading-tight mt-1">{COMPANY_PROFILE.address}</p>
                    <span className="text-[10px] text-emerald-600 font-semibold block mt-1.5">✓ Seberang Bypass Utama Sorowako</span>
                  </div>
                </div>

                {/* 2. Phone card */}
                <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-150 shadow-xs">
                  <div className="p-3 bg-slate-50 text-emerald-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Saluran Telepon & WhatsApp</h4>
                    <p className="text-sm md:text-base font-bold text-slate-800 leading-tight mt-1">{COMPANY_PROFILE.phone}</p>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-1">Layanan Fast Response Manajemen: Senin - Sabtu (08:00 - 17:00 WITA)</span>
                  </div>
                </div>

                {/* 3. Email card */}
                <div className="flex gap-4 p-5 bg-white rounded-xl border border-slate-150 shadow-xs">
                  <div className="p-3 bg-slate-50 text-emerald-600 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">Surat Elektronik Resmi</h4>
                    <p className="text-sm md:text-base font-bold text-slate-800 leading-tight mt-1">{COMPANY_PROFILE.email}</p>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-1">Gunakan subjek formal untuk korespondensi resmi dengan PT Vale.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated support indicators */}
            <div className="pt-6 border-t border-slate-200 mt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>Waktu Respons Manajemen: Rata-rata &lt; 2 Jam Kerja</span>
              </div>
              <p className="text-[10px] text-slate-400 italic font-sans pl-6">
                *Segala detail proposal fisik, kalkulator biaya rinci (Bill of Quantities), rancang bangun teknik sipil (DED), serta berkas legalitas resmi siap dikirim via POS / email setelah komunikasi awal terjalin secara kekeluargaan.
              </p>
            </div>
          </div>

          {/* Right Column: Submission Form */}
          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-display">Kirim Surat / Inquiry Digital</h3>
                <p className="text-xs text-slate-400">Silakan lengkapi formulir di bawah ini untuk mengirim pesan langsung kepada Direksi PT AAS.</p>
              </div>

              {/* Status block */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-emerald-500 text-white rounded-xl border border-emerald-400 text-xs md:text-sm flex items-center gap-3 font-medium shadow-md shadow-emerald-500/10"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <div>
                      <h5 className="font-bold">Formulir Terkirim! (Simulasi Presisi)</h5>
                      <p className="text-emerald-100 text-[10px] md:text-xs mt-0.5">Surat Anda disimpan dengan aman di Local Storage. Terima kasih atas ketertarikan Anda menjalin sinergi erat bersama PT Anugrah Adhi Santhy.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {errors.length > 0 && (
                  <div className="p-3 border border-rose-200 bg-rose-50 text-rose-700 text-xs rounded-xl font-semibold space-y-0.5">
                    <p className="font-bold">Harap perbaiki kesalahan berikut:</p>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {errors.map((err, idx) => <li key={idx}>{err}</li>)}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="ct-name" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">Nama Lengkap *</label>
                    <input
                      id="ct-name"
                      type="text"
                      className="w-full bg-slate-50/50 border border-slate-200 hover:border-slate-300 rounded-xl py-2 px-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-850"
                      placeholder="Masukkan nama lengkap Anda..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="ct-email" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">Email Resmi *</label>
                    <input
                      id="ct-email"
                      type="email"
                      className="w-full bg-slate-50/50 border border-slate-200 hover:border-slate-300 rounded-xl py-2 px-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-850"
                      placeholder="nama@perusahaan.com / gmail..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="ct-phone" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">Nomer HP / WA (Opsional)</label>
                    <input
                      id="ct-phone"
                      type="text"
                      className="w-full bg-slate-50/50 border border-slate-200 hover:border-slate-300 rounded-xl py-2 px-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-850"
                      placeholder="Contoh: 0812XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="ct-subject" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">Subjek Korespondensi</label>
                    <select
                      id="ct-subject"
                      className="w-full bg-slate-50/50 border border-slate-200 hover:border-slate-350 rounded-xl py-2 px-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-800 font-medium"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    >
                      <option value="Proposal Kerjasama Tenur">Perihal Usulan Tenur Kerja Sama (Pinjam Pakai)</option>
                      <option value="Investasi Rp5M Detail">Permintaan Detail Rencana Pembangunan Fisik (Rp5M)</option>
                      <option value="Kemitraan Pertamina">Kerjasama Keagenan / Supplier Tambahan</option>
                      <option value="Komentar Kritik Saran">Kritik, Saran & Aspirasi Umum SPBU</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="ct-desc" className="text-[10px] font-mono tracking-widest uppercase font-bold text-slate-400 block">Isi Pesan Surat *</label>
                  <textarea
                    id="ct-desc"
                    rows={5}
                    className="w-full bg-slate-50/50 border border-slate-200 hover:border-slate-300 rounded-xl p-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-800"
                    placeholder="Tuliskan pesan Anda selengkap-lengkapnya di sini..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  id="ct-submit-btn"
                  className="w-full py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Kirim Surat Manajemen</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
