
import { Users, BookA, GraduationCap, Settings } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';

export default function AdminOverview() {
  const { users, kelas, tahunAjaran } = useData();
  const navigate = useNavigate();

  const totalSiswa = users.filter(u => u.role === 'siswa').length;
  const totalGuru = users.filter(u => u.role === 'guru').length;
  const activeTahun = tahunAjaran.find(t => t.is_active);

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-[48px] font-semibold tracking-tighter leading-tight text-charcoal">Overview Sistem</h1>
        <p className="text-xl text-muted mt-2">
          Ringkasan statistik LMS Informatika saat ini. 
          {activeTahun && <span className="font-medium text-charcoal"> Tahun Ajaran Aktif: {activeTahun.nama_tahun} ({activeTahun.semester})</span>}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-std p-6 flex flex-col items-start gap-4">
          <div className="w-12 h-12 bg-cream border border-borderlight rounded-full flex items-center justify-center text-charcoal">
            <Users size={24} />
          </div>
          <div>
            <div className="text-4xl font-semibold tracking-tight">{totalSiswa}</div>
            <div className="text-muted text-sm mt-1">Total Siswa Aktif</div>
          </div>
        </div>
        
        <div className="card-std p-6 flex flex-col items-start gap-4">
          <div className="w-12 h-12 bg-cream border border-borderlight rounded-full flex items-center justify-center text-charcoal">
            <BookA size={24} />
          </div>
          <div>
            <div className="text-4xl font-semibold tracking-tight">{totalGuru}</div>
            <div className="text-muted text-sm mt-1">Total Guru</div>
          </div>
        </div>

        <div className="card-std p-6 flex flex-col items-start gap-4">
          <div className="w-12 h-12 bg-cream border border-borderlight rounded-full flex items-center justify-center text-charcoal">
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="text-4xl font-semibold tracking-tight">{kelas.length}</div>
            <div className="text-muted text-sm mt-1">Kelas Terdaftar</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card-featured p-8 space-y-6">
        <h3 className="text-2xl font-semibold tracking-tight">Aksi Cepat</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button onClick={() => navigate('/admin/pengguna')} className="card-std p-4 text-left hover:border-charcoal-40 transition-colors flex items-center gap-4">
            <div className="bg-charcoal text-cream p-2 rounded-md"><Users size={20} /></div>
            <div>
              <div className="font-medium">Kelola Pengguna</div>
              <div className="text-sm text-muted">Tambah, edit, hapus siswa & guru</div>
            </div>
          </button>
          <button onClick={() => navigate('/admin/tahun-ajaran')} className="card-std p-4 text-left hover:border-charcoal-40 transition-colors flex items-center gap-4">
            <div className="bg-charcoal text-cream p-2 rounded-md"><Settings size={20} /></div>
            <div>
              <div className="font-medium">Tahun Ajaran Baru</div>
              <div className="text-sm text-muted">Aktifkan semester ganjil/genap</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
