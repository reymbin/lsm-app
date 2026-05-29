
import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import { Users, LayoutDashboard, LogOut, BookA, Calendar, GraduationCap } from 'lucide-react';

import AdminOverview from './AdminOverview';
import AdminUsers from './AdminUsers';
import AdminKelas from './AdminKelas';
import AdminTahunAjaran from './AdminTahunAjaran';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 w-full text-left px-3 py-2 rounded-md transition-colors ${isActive ? 'bg-charcoal-4 text-charcoal font-medium' : 'hover:bg-charcoal-4 text-muted'}`;

  return (
    <div className="flex min-h-screen bg-cream">
      {/* Sidebar */}
      <div className="w-64 border-r border-borderlight flex flex-col bg-cream sticky top-0 h-screen">
        <div className="p-6 border-b border-borderlight">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal flex items-center gap-2">
            <BookA size={24} /> Admin
          </h2>
        </div>
        <div className="flex-1 py-4 flex flex-col gap-2 px-4">
          <NavLink to="/admin" end className={navLinkClass}>
            <LayoutDashboard size={20} /> Dashboard
          </NavLink>
          <NavLink to="/admin/pengguna" className={navLinkClass}>
            <Users size={20} /> Kelola Pengguna
          </NavLink>
          <NavLink to="/admin/kelas" className={navLinkClass}>
            <GraduationCap size={20} /> Kelola Kelas
          </NavLink>
          <NavLink to="/admin/tahun-ajaran" className={navLinkClass}>
            <Calendar size={20} /> Tahun Ajaran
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
          <Route path="/" element={<AdminOverview />} />
          <Route path="/pengguna" element={<AdminUsers />} />
          <Route path="/kelas" element={<AdminKelas />} />
          <Route path="/tahun-ajaran" element={<AdminTahunAjaran />} />
        </Routes>
      </div>
    </div>
  );
}
