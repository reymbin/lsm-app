import { useNavigate } from 'react-router-dom';
import { Upload, FileText } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function GuruOverview() {
  const navigate = useNavigate();
  const { currentUser, kelas, pengumpulan, tugas } = useData();

  // Find submissions that need grading for tasks created by this guru
  const myTasks = tugas.filter(t => t.guru_id === currentUser?.id);
  const myTaskIds = myTasks.map(t => t.id);
  const ungradedSubmissions = pengumpulan.filter(p => myTaskIds.includes(p.tugas_id) && p.nilai === null);

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-[48px] font-semibold tracking-tighter leading-tight text-charcoal">
          Halo, {currentUser?.nama_lengkap || 'Guru'}
        </h1>
        <p className="text-xl text-muted mt-2">Berikut adalah ringkasan aktivitas kelas Anda hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-featured p-8 space-y-6">
          <h3 className="text-2xl font-semibold tracking-tight">Kelas Diampu</h3>
          <div className="space-y-4">
            {kelas.map((k) => (
              <div key={k.id} className="card-std p-4 flex items-center justify-between hover:border-charcoal-40 transition-colors cursor-pointer">
                <div>
                  <div className="font-medium">{k.nama_kelas}</div>
                  <div className="text-sm text-muted">Informatika Dasar</div>
                </div>
                <div className="btn-surface text-sm px-3 py-1">Lihat</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-std p-8 space-y-4 bg-charcoal text-cream shadow-insetdark">
            <h3 className="text-2xl font-semibold tracking-tight text-offwhite">Aksi Cepat</h3>
            <p className="text-charcoal-83 text-cream/80">Buat materi atau tugas baru untuk siswa Anda.</p>
            <div className="flex gap-4 mt-4">
              <button onClick={() => navigate('/guru/materi')} className="btn-surface w-full flex items-center justify-center gap-2 border-none">
                <Upload size={18} /> Upload Materi
              </button>
              <button onClick={() => navigate('/guru/tugas')} className="btn-ghost w-full flex items-center justify-center gap-2 border-cream/40 text-cream hover:bg-cream/10">
                <FileText size={18} /> Buat Tugas
              </button>
            </div>
          </div>

          <div className="card-std p-6">
            <h3 className="text-xl font-medium mb-4">Menunggu Penilaian</h3>
            {ungradedSubmissions.length === 0 ? (
              <p className="text-muted">Tidak ada tugas yang menunggu dinilai.</p>
            ) : (
              <div className="space-y-3">
                {ungradedSubmissions.slice(0, 3).map((p) => {
                  const task = myTasks.find(t => t.id === p.tugas_id);
                  return (
                    <div key={p.id} className="flex justify-between items-center pb-3 border-b border-borderlight last:border-0">
                      <div>
                        <div className="font-medium">{task?.judul}</div>
                        <div className="text-sm text-muted">1 Siswa Baru Mengumpulkan</div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    </div>
                  );
                })}
                {ungradedSubmissions.length > 3 && (
                  <button onClick={() => navigate('/guru/penilaian')} className="text-sm text-ringblue hover:underline">
                    Lihat semua...
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
