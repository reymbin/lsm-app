import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Kelas } from '../../context/DataContext';
import { Plus, Trash2, Edit2 } from 'lucide-react';

export default function AdminKelas() {
  const { kelas, addKelas, updateKelas, deleteKelas } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Partial<Kelas> | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.id) {
      updateKelas(editData.id, editData);
    } else {
      if (editData?.nama_kelas) {
        addKelas(editData as Omit<Kelas, 'id'>);
      }
    }
    setShowModal(false);
    setEditData(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Kelola Kelas</h1>
          <p className="text-muted mt-1">Daftar kelas yang tersedia di sistem.</p>
        </div>
        <button 
          onClick={() => { setEditData({}); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Kelas
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {kelas.length === 0 && (
          <div className="col-span-full text-center p-8 text-muted border border-dashed border-borderlight rounded-xl">
            Belum ada kelas.
          </div>
        )}
        {kelas.map(k => (
          <div key={k.id} className="card-std p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{k.nama_kelas}</h3>
              <p className="text-sm text-muted mt-1">Kode: {k.id}</p>
            </div>
            <div className="flex gap-2 justify-end mt-6 border-t border-borderlight pt-4">
              <button onClick={() => { setEditData(k); setShowModal(true); }} className="p-2 text-muted hover:text-charcoal transition-colors">
                <Edit2 size={18} />
              </button>
              <button onClick={() => confirm('Hapus kelas ini?') && deleteKelas(k.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center p-4 z-50">
          <div className="card-std p-6 w-full max-w-sm bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">{editData?.id ? 'Edit Kelas' : 'Tambah Kelas'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Kelas</label>
                <input 
                  type="text" required
                  className="input-std w-full uppercase"
                  placeholder="e.g. X RPL 1"
                  value={editData?.nama_kelas || ''}
                  onChange={e => setEditData({...editData, nama_kelas: e.target.value.toUpperCase()})}
                />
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
