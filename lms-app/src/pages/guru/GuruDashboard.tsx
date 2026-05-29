import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import { Users, LayoutDashboard, LogOut, FileText, CheckCircle, Upload } from 'lucide-react';
import GuruOverview from './GuruOverview';
import GuruMateri from './GuruMateri';
import GuruTugas from './GuruTugas';
import GuruPenilaian from './GuruPenilaian';

export default function GuruDashboard() {
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 w-full text-left px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-charcoal-4 text-charcoal font-medium' : 'hover:bg-charcoal-4 text-muted'}`;

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <div className="w-64 border-r border-borderlight flex flex-col bg-cream sticky top-0 h-screen">
        <div className="p-6 border-b border-borderlight">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal flex items-center gap-2">
            <Users size={24} /> Ruang Guru
          </h2>
        </div>
        <div className="flex-1 py-4 flex flex-col gap-2 px-4">
          <NavLink to="/guru" end className={navLinkClass}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/guru/materi" className={navLinkClass}>
            <Upload size={20} /> Kelola Materi
          </NavLink>
          <NavLink to="/guru/tugas" className={navLinkClass}>
            <FileText size={20} /> Kelola Tugas
          </NavLink>
          <NavLink to="/guru/penilaian" className={navLinkClass}>
            <CheckCircle size={20} /> Penilaian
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
          <Route path="/" element={<GuruOverview />} />
          <Route path="/materi" element={<GuruMateri />} />
          <Route path="/tugas" element={<GuruTugas />} />
          <Route path="/penilaian" element={<GuruPenilaian />} />
        </Routes>
      </div>
    </div>
  );
}
