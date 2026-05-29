import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Tugas } from '../../context/DataContext';
import { Clock, Upload, CheckCircle } from 'lucide-react';

export default function SiswaTugas() {
  const { currentUser, tugas, pengumpulan, addPengumpulan } = useData();
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Tugas | null>(null);

  const publishedTugas = tugas.filter(t => t.is_published && t.kelas_id === currentUser?.kelas_id);
  const mySubmissions = pengumpulan.filter(p => p.siswa_id === currentUser?.id);
  const submittedTaskIds = mySubmissions.map(p => p.tugas_id);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTask && currentUser) {
      addPengumpulan({
        tugas_id: selectedTask.id,
        siswa_id: currentUser.id,
        file_jawaban: 'jawaban_siswa.pdf', // Mocked file
        nilai: null,
        feedback_guru: ''
      });
    }
    setShowModal(false);
    setSelectedTask(null);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-semibold tracking-tighter text-charcoal flex items-center gap-2">
          <Clock size={28} /> Daftar Tugas
        </h1>
        <p className="text-muted mt-1">Selesaikan tugas sebelum tenggat waktu berakhir.</p>
      </div>

      <div className="card-std overflow-hidden">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-borderlight bg-charcoal-4">
              <th className="p-4 font-medium text-charcoal-83">Judul Tugas</th>
              <th className="p-4 font-medium text-charcoal-83">Tenggat Waktu</th>
              <th className="p-4 font-medium text-charcoal-83">Status</th>
              <th className="p-4 font-medium text-charcoal-83 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {publishedTugas.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-muted">Belum ada tugas.</td></tr>
            )}
            {publishedTugas.map(t => {
              const isSubmitted = submittedTaskIds.includes(t.id);
              const submission = mySubmissions.find(p => p.tugas_id === t.id);

              return (
                <tr key={t.id} className="border-b border-borderlight hover:bg-charcoal-3 transition-colors">
                  <td className="p-4">
                    <div className="font-medium">{t.judul}</div>
                    <div className="text-sm text-muted line-clamp-1">{t.deskripsi}</div>
                  </td>
                  <td className="p-4 text-sm text-charcoal-82">
                    {new Date(t.deadline_date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </td>
                  <td className="p-4">
                    {isSubmitted ? (
                      <div className="flex items-center gap-2 text-green-700 font-semibold bg-green-100 w-max px-2 py-1 rounded-md text-sm">
                        <CheckCircle size={16} /> Dikumpulkan
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-orange-700 font-medium bg-orange-100 w-max px-2 py-1 rounded-md text-sm">
                        <Clock size={16} /> Belum Dikerjakan
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    {isSubmitted ? (
                      <button className="btn-surface text-sm border border-borderlight cursor-default" disabled>
                        Terkirim ({submission?.file_jawaban})
                      </button>
                    ) : (
                      <button 
                        onClick={() => { setSelectedTask(t); setShowModal(true); }}
                        className="btn-primary text-sm flex items-center gap-2 ml-auto"
                      >
                        <Upload size={16} /> Kumpulkan
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && selectedTask && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center p-4 z-50">
          <div className="card-std p-6 w-full max-w-md bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-2">Kumpulkan Tugas</h2>
            <div className="mb-6 p-4 border border-borderlight rounded-lg bg-charcoal-3 text-sm">
              <div className="font-medium">{selectedTask.judul}</div>
              <div className="text-muted mt-1">{selectedTask.deskripsi}</div>
              <div className="text-charcoal-83 mt-3">Deadline: {new Date(selectedTask.deadline_date).toLocaleString()}</div>
            </div>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Unggah File Jawaban</label>
                <input 
                  type="file" required
                  className="w-full text-sm text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-charcoal file:text-cream hover:file:bg-charcoal/80 cursor-pointer"
                />
              </div>
              <div className="flex gap-2 justify-end mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="btn-ghost">Batal</button>
                <button type="submit" className="btn-primary flex items-center gap-2"><Upload size={18} /> Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
