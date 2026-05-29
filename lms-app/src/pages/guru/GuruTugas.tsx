import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Tugas } from '../../context/DataContext';
import { Plus, Trash2, Edit2, CheckCircle, Circle } from 'lucide-react';

export default function GuruTugas() {
  const { currentUser, tugas, kelas, addTugas, updateTugas, deleteTugas } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Partial<Tugas>>({});

  const myTugas = tugas.filter(t => t.guru_id === currentUser?.id);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.id) {
      updateTugas(editData.id, editData);
    } else {
      if (editData?.judul && currentUser && editData?.kelas_id) {
        addTugas({
          guru_id: currentUser.id,
          kelas_id: editData.kelas_id,
          judul: editData.judul,
          deskripsi: editData.deskripsi || '',
          deadline_date: editData.deadline_date || new Date().toISOString(),
          is_published: editData.is_published || false
        });
      }
    }
    setShowModal(false);
    setEditData({});
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Kelola Tugas</h1>
          <p className="text-muted mt-1">Buat tugas atau kuis dan atur batas waktunya.</p>
        </div>
        <button 
          onClick={() => { setEditData({ is_published: true }); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Buat Tugas Baru
        </button>
      </div>

      <div className="card-std overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-borderlight bg-charcoal-4">
              <th className="p-4 font-medium text-charcoal-83 w-16">Status</th>
              <th className="p-4 font-medium text-charcoal-83">Judul Tugas</th>
              <th className="p-4 font-medium text-charcoal-83">Tenggat Waktu</th>
              <th className="p-4 font-medium text-charcoal-83 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {myTugas.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-muted">Belum ada tugas dibuat.</td></tr>
            )}
            {myTugas.map(t => (
              <tr key={t.id} className="border-b border-borderlight hover:bg-charcoal-3 transition-colors">
                <td className="p-4">
                  <button onClick={() => updateTugas(t.id, { is_published: !t.is_published })} title={t.is_published ? "Unpublish" : "Publish"}>
                    {t.is_published ? <CheckCircle size={20} className="text-green-600" /> : <Circle size={20} className="text-muted" />}
                  </button>
                </td>
                <td className="p-4">
                  <div className="font-medium flex items-center gap-2">
                    {t.judul}
                    <span className="text-[10px] bg-charcoal text-cream px-1.5 py-0.5 rounded uppercase tracking-wider">{kelas.find(k => k.id === t.kelas_id)?.nama_kelas}</span>
                  </div>
                  <div className="text-sm text-muted line-clamp-1">{t.deskripsi}</div>
                </td>
                <td className="p-4 text-sm text-charcoal-82">
                  {new Date(t.deadline_date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </td>
                <td className="p-4 flex items-center justify-end gap-2">
                  <button onClick={() => { setEditData(t); setShowModal(true); }} className="p-2 text-muted hover:text-charcoal transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => confirm('Hapus tugas ini?') && deleteTugas(t.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center p-4 z-50">
          <div className="card-std p-6 w-full max-w-md bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">{editData?.id ? 'Edit Tugas' : 'Buat Tugas Baru'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Judul Tugas</label>
                <input 
                  type="text" required
                  className="input-std w-full"
                  value={editData?.judul || ''}
                  onChange={e => setEditData({...editData, judul: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Deskripsi Lengkap</label>
                <textarea 
                  className="input-std w-full h-24 resize-none"
                  value={editData?.deskripsi || ''}
                  onChange={e => setEditData({...editData, deskripsi: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tenggat Waktu (Deadline)</label>
                <input 
                  type="date" required
                  className="input-std w-full"
                  value={editData?.deadline_date ? new Date(editData.deadline_date).toISOString().split('T')[0] : ''}
                  onChange={e => setEditData({...editData, deadline_date: new Date(e.target.value).toISOString()})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Ditugaskan ke Kelas</label>
                <select 
                  className="input-std w-full cursor-pointer" required
                  value={editData?.kelas_id || ''}
                  onChange={e => setEditData({...editData, kelas_id: e.target.value})}
                >
                  <option value="" disabled>Pilih Kelas...</option>
                  {kelas.map(k => (
                    <option key={k.id} value={k.id}>{k.nama_kelas}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <input 
                  type="checkbox" 
                  id="published" 
                  className="w-4 h-4 rounded text-charcoal focus:ring-ringblue cursor-pointer"
                  checked={editData?.is_published || false}
                  onChange={e => setEditData({...editData, is_published: e.target.checked})}
                />
                <label htmlFor="published" className="text-sm font-medium cursor-pointer text-charcoal">Publish Sekarang (Terlihat oleh siswa)</label>
              </div>
              <div className="flex gap-2 justify-end mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="btn-ghost">Batal</button>
                <button type="submit" className="btn-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
