import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, BookOpen, Clock, CheckCircle } from 'lucide-react';

import SiswaOverview from './SiswaOverview';
import SiswaMateri from './SiswaMateri';
import SiswaTugas from './SiswaTugas';
import SiswaNilai from './SiswaNilai';

export default function SiswaDashboard() {
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 w-full text-left px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-charcoal-4 text-charcoal font-medium' : 'hover:bg-charcoal-4 text-muted'}`;

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <div className="w-64 border-r border-borderlight flex flex-col bg-cream sticky top-0 h-screen">
        <div className="p-6 border-b border-borderlight">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal flex items-center gap-2">
            <BookOpen size={24} /> Ruang Siswa
          </h2>
        </div>
        <div className="flex-1 py-4 flex flex-col gap-2 px-4">
          <NavLink to="/siswa" end className={navLinkClass}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/siswa/materi" className={navLinkClass}>
            <BookOpen size={20} /> Materi Pelajaran
          </NavLink>
          <NavLink to="/siswa/tugas" className={navLinkClass}>
            <Clock size={20} /> Daftar Tugas
          </NavLink>
          <NavLink to="/siswa/nilai" className={navLinkClass}>
            <CheckCircle size={20} /> Nilai & Evaluasi
          </NavLink>
        </div>
        <div className="p-4 border-t border-borderlight">
          <button onClick={() => navigate('/')} className="btn-ghost w-full flex justify-center gap-2">
            <LogOut size={18} /> Keluar
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 lg:p-16 h-screen overflow-y-auto">
        <Routes>
          <Route path="/" element={<SiswaOverview />} />
          <Route path="/materi" element={<SiswaMateri />} />
          <Route path="/tugas" element={<SiswaTugas />} />
          <Route path="/nilai" element={<SiswaNilai />} />
        </Routes>
      </div>
    </div>
  );
}
