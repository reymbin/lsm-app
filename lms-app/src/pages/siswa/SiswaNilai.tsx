import { useData } from '../../context/DataContext';
import { CheckCircle, Clock } from 'lucide-react';

export default function SiswaNilai() {
  const { currentUser, tugas, pengumpulan } = useData();

  const mySubmissions = pengumpulan.filter(p => p.siswa_id === currentUser?.id);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-semibold tracking-tighter text-charcoal flex items-center gap-2">
          <CheckCircle size={28} /> Nilai & Evaluasi
        </h1>
        <p className="text-muted mt-1">Daftar nilai dari tugas-tugas yang telah Anda kumpulkan.</p>
      </div>

      <div className="space-y-4">
        {mySubmissions.length === 0 && (
          <div className="text-center p-8 text-muted border border-dashed border-borderlight rounded-xl">
            Belum ada tugas yang Anda kumpulkan.
          </div>
        )}
        {mySubmissions.map(p => {
          const task = tugas.find(t => t.id === p.tugas_id);
          
          return (
            <div key={p.id} className="card-std p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-borderlight pb-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{task?.judul || 'Tugas tidak ditemukan'}</h3>
                  <p className="text-sm text-muted mt-1">Dikumpulkan pada: {new Date(p.submitted_at).toLocaleDateString()}</p>
                </div>
                <div>
                  {p.nilai !== null ? (
                    <div className="flex flex-col items-end">
                      <span className="text-4xl font-bold text-charcoal">{p.nilai}</span>
                      <span className="text-sm text-muted">dari 100</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-orange-700 font-medium bg-orange-100 px-3 py-2 rounded-md">
                      <Clock size={18} /> Menunggu Penilaian Guru
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-charcoal-83 mb-2">Komentar & Feedback Guru:</h4>
                <div className="p-4 bg-charcoal-3 rounded-lg border border-borderlight min-h-[60px] text-charcoal">
                  {p.nilai !== null ? (
                    p.feedback_guru ? <p>{p.feedback_guru}</p> : <p className="text-muted italic">Tidak ada komentar.</p>
                  ) : (
                    <p className="text-muted italic">Nilai belum dimasukkan, belum ada feedback.</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
