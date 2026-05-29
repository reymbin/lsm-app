import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { TahunAjaran } from '../../context/DataContext';
import { Plus, Trash2, Edit2, CheckCircle, Circle } from 'lucide-react';

export default function AdminTahunAjaran() {
  const { tahunAjaran, addTahunAjaran, updateTahunAjaran, deleteTahunAjaran, setActiveTahunAjaran } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Partial<TahunAjaran> | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.id) {
      updateTahunAjaran(editData.id, editData);
    } else {
      if (editData?.nama_tahun && editData?.semester) {
        addTahunAjaran({ ...editData, is_active: false } as Omit<TahunAjaran, 'id'>);
      }
    }
    setShowModal(false);
    setEditData(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Tahun Ajaran</h1>
          <p className="text-muted mt-1">Kelola dan aktifkan tahun ajaran berjalan.</p>
        </div>
        <button 
          onClick={() => { setEditData({ semester: 'Ganjil' }); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Tahun Ajaran
        </button>
      </div>

      <div className="card-std overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-borderlight bg-charcoal-4">
              <th className="p-4 font-medium text-charcoal-83">Status</th>
              <th className="p-4 font-medium text-charcoal-83">Tahun Ajaran</th>
              <th className="p-4 font-medium text-charcoal-83">Semester</th>
              <th className="p-4 font-medium text-charcoal-83 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {tahunAjaran.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-muted">Belum ada data.</td></tr>
            )}
            {tahunAjaran.map(t => (
              <tr key={t.id} className="border-b border-borderlight hover:bg-charcoal-3 transition-colors">
                <td className="p-4">
                  <button onClick={() => setActiveTahunAjaran(t.id)} className="flex items-center gap-2 text-sm font-medium">
                    {t.is_active ? <CheckCircle size={20} className="text-green-600" /> : <Circle size={20} className="text-muted" />}
                    {t.is_active ? 'Aktif' : 'Non-aktif'}
                  </button>
                </td>
                <td className="p-4 font-medium">{t.nama_tahun}</td>
                <td className="p-4">{t.semester}</td>
                <td className="p-4 flex items-center justify-end gap-2">
                  <button onClick={() => { setEditData(t); setShowModal(true); }} className="p-2 text-muted hover:text-charcoal transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => confirm('Hapus tahun ajaran?') && deleteTahunAjaran(t.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors" disabled={t.is_active}>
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
          <div className="card-std p-6 w-full max-w-sm bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">{editData?.id ? 'Edit Tahun Ajaran' : 'Tambah Tahun Ajaran'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Tahun (contoh: 2025/2026)</label>
                <input 
                  type="text" required
                  className="input-std w-full"
                  value={editData?.nama_tahun || ''}
                  onChange={e => setEditData({...editData, nama_tahun: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Semester</label>
                <select 
                  className="input-std w-full bg-cream cursor-pointer"
                  value={editData?.semester || 'Ganjil'}
                  onChange={e => setEditData({...editData, semester: e.target.value as 'Ganjil' | 'Genap'})}
                >
                  <option value="Ganjil">Ganjil</option>
                  <option value="Genap">Genap</option>
                </select>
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
