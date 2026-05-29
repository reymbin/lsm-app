import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, CheckCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';

export default function SiswaOverview() {
  const navigate = useNavigate();
  const { currentUser, materi, tugas, pengumpulan } = useData();

  // Published tasks for this student's class
  const publishedTugas = tugas.filter(t => t.is_published && t.kelas_id === currentUser?.kelas_id);
  
  // Tasks not yet submitted by this student
  const mySubmissions = pengumpulan.filter(p => p.siswa_id === currentUser?.id);
  const submittedTaskIds = mySubmissions.map(p => p.tugas_id);
  const pendingTugas = publishedTugas.filter(t => !submittedTaskIds.includes(t.id));

  // Sort pending tasks by deadline closest to now
  pendingTugas.sort((a, b) => new Date(a.deadline_date).getTime() - new Date(b.deadline_date).getTime());
  const closestTugas = pendingTugas[0];

  const recentMateri = materi
    .filter(m => m.kelas_id === currentUser?.kelas_id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 3);
  
  const gradedSubmissions = mySubmissions.filter(p => p.nilai !== null);
  
  // Calculate progress
  const totalMateri = materi.filter(m => m.kelas_id === currentUser?.kelas_id).length;
  const materiProgress = totalMateri > 0 ? 100 : 0; // Simplified for demo
  const totalTugas = publishedTugas.length;
  const finishedTugas = mySubmissions.length;
  const tugasProgress = totalTugas > 0 ? Math.round((finishedTugas / totalTugas) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-[48px] font-semibold tracking-tighter leading-tight text-charcoal">
          Halo, {currentUser?.nama_lengkap || 'Siswa'}!
        </h1>
        <p className="text-xl text-muted mt-2">Terus semangat belajar hari ini.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Deadlines & Tasks */}
        <div className="md:col-span-2 space-y-6">
          {closestTugas ? (
            <div className="card-featured p-8 space-y-6 bg-charcoal text-cream shadow-insetdark relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-cream/80 mb-2">
                  <Clock size={16} /> Deadline Terdekat
                </div>
                <h3 className="text-3xl font-semibold tracking-tight text-offwhite">{closestTugas.judul}</h3>
                <p className="text-cream/80 mt-2">
                  Tenggat: {new Date(closestTugas.deadline_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
                <div className="mt-6 flex gap-4">
                  <button onClick={() => navigate('/siswa/tugas')} className="btn-surface px-6">Kerjakan Sekarang</button>
                </div>
              </div>
              <div className="absolute -right-12 -top-12 w-48 h-48 bg-cream/10 rounded-full blur-2xl"></div>
            </div>
          ) : (
            <div className="card-featured p-8 space-y-4 bg-charcoal-4 text-charcoal shadow-sm border border-borderlight text-center">
              <div className="mx-auto w-12 h-12 bg-cream rounded-full flex items-center justify-center text-green-600 mb-2">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight">Hore! Tidak Ada Tugas</h3>
              <p className="text-muted">Anda telah menyelesaikan semua tugas yang diberikan.</p>
            </div>
          )}

          <div className="card-std p-6">
            <h3 className="text-xl font-medium mb-4 flex items-center gap-2">
              <BookOpen size={20} /> Materi Terbaru
            </h3>
            {recentMateri.length === 0 ? (
              <p className="text-muted text-sm">Belum ada materi dipublikasikan.</p>
            ) : (
              <div className="space-y-4">
                {recentMateri.map(m => (
                  <div key={m.id} onClick={() => navigate('/siswa/materi')} className="flex items-center justify-between p-4 border border-borderlight rounded-lg hover:bg-charcoal-4 transition-colors cursor-pointer">
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-cream border border-borderlight rounded-md">
                        <BookOpen size={24} className="text-charcoal" />
                      </div>
                      <div>
                        <div className="font-medium line-clamp-1">{m.judul}</div>
                        <div className="text-sm text-muted">Dipublikasikan: {new Date(m.created_at).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <button className="btn-ghost text-sm px-4 hidden sm:block">Baca</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Stats & Recent Grades */}
        <div className="space-y-6">
          <div className="card-std p-6">
            <h3 className="text-xl font-medium mb-4">Progres Belajar</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-muted">Materi Selesai</span>
                <span className="font-medium">{totalMateri}/{totalMateri}</span>
              </div>
              <div className="w-full bg-borderlight rounded-full h-2">
                <div className="bg-charcoal h-2 rounded-full" style={{ width: `${materiProgress}%` }}></div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-muted">Tugas Diselesaikan</span>
                <span className="font-medium">{finishedTugas}/{totalTugas}</span>
              </div>
              <div className="w-full bg-borderlight rounded-full h-2">
                <div className="bg-charcoal h-2 rounded-full" style={{ width: `${tugasProgress}%` }}></div>
              </div>
            </div>
          </div>

          <div className="card-std p-6">
            <h3 className="text-xl font-medium mb-4">Nilai Terakhir</h3>
            {gradedSubmissions.length === 0 ? (
              <p className="text-muted text-sm">Belum ada nilai baru.</p>
            ) : (
              <div className="space-y-4">
                {gradedSubmissions.slice(0, 3).map(p => {
                  const task = tugas.find(t => t.id === p.tugas_id);
                  return (
                    <div key={p.id} className="flex justify-between items-center border-b border-borderlight pb-3 last:border-0">
                      <div>
                        <div className="font-medium text-sm line-clamp-1">{task?.judul}</div>
                        <div className="text-xs text-muted line-clamp-1">{p.feedback_guru || 'Tidak ada komentar'}</div>
                      </div>
                      <div className="text-2xl font-semibold ml-2">{p.nilai}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


