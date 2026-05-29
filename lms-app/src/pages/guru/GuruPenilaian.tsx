import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Pengumpulan } from '../../context/DataContext';
import { FileText, CheckCircle, Clock } from 'lucide-react';

export default function GuruPenilaian() {
  const { currentUser, tugas, users, pengumpulan, kelas, updatePengumpulan } = useData();
  const [selectedTask, setSelectedTask] = useState<string>('all');
  const [selectedKelas, setSelectedKelas] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Pengumpulan | null>(null);
  const [nilai, setNilai] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const myTasks = tugas.filter(t => t.guru_id === currentUser?.id);
  const myTaskIds = myTasks.map(t => t.id);
  
  // Get submissions for tasks belonging to this guru
  const mySubmissions = pengumpulan.filter(p => myTaskIds.includes(p.tugas_id));
  
  // Filter by Task
  let filteredSubmissions = selectedTask === 'all' 
    ? mySubmissions 
    : mySubmissions.filter(p => p.tugas_id === selectedTask);

  // Filter by Class
  if (selectedKelas !== 'all') {
    filteredSubmissions = filteredSubmissions.filter(p => {
      const student = users.find(u => u.id === p.siswa_id);
      return student?.kelas_id === selectedKelas;
    });
  }

  const getStudentInfo = (id: string) => {
    const s = users.find(u => u.id === id);
    const kName = kelas.find(k => k.id === s?.kelas_id)?.nama_kelas || 'Tanpa Kelas';
    return { name: s?.nama_lengkap || 'Unknown', className: kName };
  };

  const getTaskName = (id: string) => tugas.find(t => t.id === id)?.judul || 'Unknown';

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.id) {
      updatePengumpulan(editData.id, {
        nilai: nilai === '' ? null : Number(nilai),
        feedback_guru: feedback
      });
    }
    setShowModal(false);
    setEditData(null);
  };

  const openGradingModal = (p: Pengumpulan) => {
    setEditData(p);
    setNilai(p.nilai !== null ? String(p.nilai) : '');
    setFeedback(p.feedback_guru || '');
    setShowModal(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Penilaian Tugas</h1>
          <p className="text-muted mt-1">Periksa pekerjaan siswa berdasarkan kelas dan tugas.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <select 
            className="input-std w-full sm:w-[150px]"
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
          >
            <option value="all">Semua Kelas</option>
            {kelas.map(k => (
              <option key={k.id} value={k.id}>{k.nama_kelas}</option>
            ))}
          </select>
          <select 
            className="input-std w-full sm:w-[200px]"
            value={selectedTask}
            onChange={(e) => setSelectedTask(e.target.value)}
          >
            <option value="all">Semua Tugas</option>
            {myTasks.map(t => (
              <option key={t.id} value={t.id}>{t.judul}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="card-std overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-borderlight bg-charcoal-4">
              <th className="p-4 font-medium text-charcoal-83">Siswa</th>
              <th className="p-4 font-medium text-charcoal-83">Tugas</th>
              <th className="p-4 font-medium text-charcoal-83">File Jawaban</th>
              <th className="p-4 font-medium text-charcoal-83">Status / Nilai</th>
              <th className="p-4 font-medium text-charcoal-83 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubmissions.length === 0 && (
              <tr><td colSpan={5} className="p-8 text-center text-muted">Belum ada pengumpulan.</td></tr>
            )}
            {filteredSubmissions.map(p => {
              const { name, className } = getStudentInfo(p.siswa_id);
              return (
                <tr key={p.id} className="border-b border-borderlight hover:bg-charcoal-3 transition-colors">
                  <td className="p-4">
                    <div className="font-medium">{name}</div>
                    <div className="text-xs text-muted">{className}</div>
                  </td>
                  <td className="p-4 text-sm">{getTaskName(p.tugas_id)}</td>
                  <td className="p-4">
                    <a href="#" className="flex items-center gap-2 text-ringblue hover:underline text-sm font-medium">
                      <FileText size={16} /> {p.file_jawaban}
                    </a>
                    <div className="text-xs text-muted mt-1">Dikumpulkan: {new Date(p.submitted_at).toLocaleDateString()}</div>
                  </td>
                  <td className="p-4">
                    {p.nilai !== null ? (
                      <div className="flex items-center gap-2 text-green-700 font-semibold bg-green-100 w-max px-2 py-1 rounded-md text-sm">
                        <CheckCircle size={16} /> {p.nilai}/100
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-orange-700 font-medium bg-orange-100 w-max px-2 py-1 rounded-md text-sm">
                        <Clock size={16} /> Menunggu
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => openGradingModal(p)} className="btn-surface text-sm border border-borderlight">
                      {p.nilai !== null ? 'Edit Nilai' : 'Beri Nilai'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center p-4 z-50">
          <div className="card-std p-6 w-full max-w-lg bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-1">Form Penilaian</h2>
            <p className="text-sm text-muted mb-6">
              Siswa: <span className="font-medium text-charcoal">{getStudentInfo(editData?.siswa_id || '').name}</span>
            </p>
            <div className="mb-4 p-4 border border-borderlight rounded-lg bg-charcoal-3">
              <a href="#" className="flex items-center gap-2 text-ringblue font-medium mb-1"><FileText size={16} /> {editData?.file_jawaban}</a>
              <p className="text-xs text-muted">Klik untuk mengunduh/melihat jawaban siswa.</p>
            </div>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nilai (0 - 100)</label>
                <input 
                  type="number" min="0" max="100" required
                  className="input-std w-full text-xl font-semibold"
                  value={nilai}
                  onChange={e => setNilai(e.target.value)}
                  placeholder="Beri nilai..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Feedback/Komentar</label>
                <textarea 
                  className="input-std w-full h-24 resize-none"
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  placeholder="Berikan masukan kepada siswa terkait tugas ini..."
                />
              </div>
              
              <div className="flex gap-2 justify-end mt-6 pt-4 border-t border-borderlight">
                <button type="button" onClick={() => setShowModal(false)} className="btn-ghost">Batal</button>
                <button type="submit" className="btn-primary flex items-center gap-2"><CheckCircle size={18} /> Publikasi Nilai</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
