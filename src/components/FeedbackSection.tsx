/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialFeedback } from '../data';
import { FeedbackItem } from '../types';
import { MessageSquare, Calendar, User, Building, Heart, Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FeedbackSection() {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    // Load from local storage or fallback to initial feedback
    const saved = localStorage.getItem('aas_feedback_board');
    if (saved) {
      try {
        setFeedbacks(JSON.parse(saved));
      } catch (e) {
        setFeedbacks(initialFeedback);
      }
    } else {
      setFeedbacks(initialFeedback);
    }
  }, []);

  const saveToStorage = (updated: FeedbackItem[]) => {
    localStorage.setItem('aas_feedback_board', JSON.stringify(updated));
    setFeedbacks(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !role.trim() || !message.trim()) {
      setErrorMsg('Harap lengkapi Nama, Peran/Profesi, dan isi Pendapat Anda.');
      return;
    }

    const newItem: FeedbackItem = {
      id: Date.now().toString(),
      name: name,
      role: role,
      organization: organization || 'Warga Sorowako Luwu Timur',
      message: message,
      timestamp: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'numeric', day: 'numeric' }),
      isCustom: true
    };

    const updated = [newItem, ...feedbacks];
    saveToStorage(updated);
    
    // reset form fields
    setName('');
    setRole('');
    setOrganization('');
    setMessage('');
    setHasSubmitted(true);

    setTimeout(() => {
      setHasSubmitted(false);
    }, 4000);
  };

  return (
    <section id="komunitas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-850 rounded-full text-xs font-semibold uppercase tracking-wider border border-teal-100">
            Suara Publik & Aspirasi Warga
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Forum Dukungan & Komunitas Sorowako
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">
            Dengar tanggapan langsung dari warga, pelaku UMKM, dan tokoh pemuda lingkar tambang mengenai pelayanan kami dan rencana transformasi Integrated Service Station.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Panel: Feedback feed list */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                  <span>Daftar Pendapat Terdaftar ({feedbacks.length})</span>
                </h3>
                <span className="text-xs bg-slate-100 text-slate-500 px-2.5 py-1 rounded font-mono font-semibold">
                  PERSISTENSI LOKAL
                </span>
              </div>

              {/* Scrollable Feed height constraint */}
              <div id="feedback-scroll-feed" className="space-y-4 max-h-[500px] overflow-y-auto pr-3 scroller">
                <AnimatePresence initial={false}>
                  {feedbacks.map((item) => (
                    <motion.div
                      key={item.id}
                      id={`feedback-item-${item.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`p-5 rounded-xl border transition-all duration-300 bg-white ${
                        item.isCustom
                          ? 'border-emerald-200 bg-emerald-50/20 shadow-sm shadow-emerald-50'
                          : 'border-slate-150 shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 border uppercase text-white tracking-wider ${
                            item.isCustom
                              ? 'bg-emerald-600 border-emerald-500'
                              : 'bg-slate-700 border-slate-600'
                          }`}>
                            {item.name.substring(0, 2)}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 text-xs md:text-sm leading-tight flex items-center gap-1.5">
                              <span>{item.name}</span>
                              {item.isCustom && (
                                <span className="inline-block px-1.5 py-0.5 bg-emerald-100 text-[9px] text-emerald-800 font-bold rounded">
                                  Dukungan Baru
                                </span>
                              )}
                            </h4>
                            <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                              {item.role} &bull; <span className="text-emerald-700">{item.organization}</span>
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 font-semibold flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.timestamp}
                        </span>
                      </div>

                      <p className="text-xs md:text-sm text-slate-600 leading-relaxed mt-3 pt-2 border-t border-slate-100 italic">
                        &ldquo;{item.message}&rdquo;
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {feedbacks.length === 0 && (
                  <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <p className="text-slate-400 text-xs text-center">Belum ada opini publik terdaftar. Jadilah yang pertama memberikan aspirasi!</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 text-xs text-slate-400 flex items-center gap-1 justify-center lg:justify-start">
              <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500 animate-pulse animate-duration-1000" />
              <span>PT AAS menjamin setiap suara warga Sorowako didengarkan secara sungguh-sungguh.</span>
            </div>
          </div>

          {/* Right Panel: Interactive Form */}
          <div className="lg:col-span-5 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-display">Tulis Dukungan / Aspirasi Anda</h3>
                <p className="text-xs text-slate-500 mt-1">Dukungan Anda memberikan dorongan moral yang kuat untuk perpanjangan kerja sama SPBU Sorowako demi kepentingan publik luas.</p>
              </div>

              {/* Submission status alert overlay */}
              <AnimatePresence>
                {hasSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="p-3 bg-emerald-500 text-white rounded-xl border border-emerald-400 text-xs flex items-center gap-2 font-medium"
                  >
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Terima kasih! Opini aspirasi Anda berhasil terdaftar secara instan di papan komunitas kami.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {errorMsg && (
                  <p id="feedback-error" className="p-2 border border-rose-200 bg-rose-50 rounded-lg text-rose-700 text-xs font-semibold">
                    ⚠ {errorMsg}
                  </p>
                )}

                <div className="space-y-1">
                  <label htmlFor="fb-name" className="text-[11px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                    Nama Lengkap <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      id="fb-name"
                      type="text"
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-800 font-semibold"
                      placeholder="Masukkan nama lengkap Anda..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="fb-role" className="text-[11px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                    Pekerjaan / Peran Sosial <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="fb-role"
                    type="text"
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-850"
                    placeholder="Contoh: Pegawai Swasta, Pedagang Sembako, Pengawas K3"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="fb-org" className="text-[11px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                    Afiliasi / Organisasi (Opsional)
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
                    <input
                      id="fb-org"
                      type="text"
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-800"
                      placeholder="Contoh: Koperasi Mandiri Sorowako, Lingkar Tambang Nuha"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="fb-message" className="text-[11px] font-mono tracking-widest uppercase font-bold text-slate-400 block">
                    Pendapat & Harapan Anda <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="fb-message"
                    rows={4}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none text-slate-800"
                    placeholder="Tuliskan harapan Anda mengenai rencana stasiun pengisian energi terintegrasi di Sorowako ini..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  id="fb-submit-btn"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 active:scale-98 transition-all rounded-xl text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-600/10 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim Pendapat Sekarang</span>
                </button>
              </form>
            </div>
            
            <div className="pt-4 border-t border-slate-200 mt-4 text-[10px] text-slate-400 font-mono text-center">
              Papan Aspirasi Sorowako &bull; PT AAS
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
