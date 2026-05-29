import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { Materi } from '../../context/DataContext';
import { Plus, Trash2, FileText } from 'lucide-react';

export default function GuruMateri() {
  const { currentUser, materi, kelas, addMateri, deleteMateri } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Partial<Materi>>({});

  const myMateri = materi.filter(m => m.guru_id === currentUser?.id);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.judul && currentUser && editData?.kelas_id) {
      addMateri({
        guru_id: currentUser.id,
        kelas_id: editData.kelas_id,
        judul: editData.judul,
        deskripsi: editData.deskripsi || '',
        file_url: editData.file_url || 'materi.pdf'
      });
    }
    setShowModal(false);
    setEditData({});
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Kelola Materi</h1>
          <p className="text-muted mt-1">Upload bahan ajar dan dokumen untuk siswa.</p>
        </div>
        <button 
          onClick={() => { setEditData({}); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Upload Materi
        </button>
      </div>

      <div className="space-y-4">
        {myMateri.length === 0 && (
          <div className="text-center p-8 text-muted border border-dashed border-borderlight rounded-xl">
            Belum ada materi yang diupload.
          </div>
        )}
        {myMateri.map(m => (
          <div key={m.id} className="card-std p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cream border border-borderlight rounded-md text-charcoal">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{m.judul}</h3>
                <span className="text-xs bg-charcoal-4 text-charcoal px-2 py-0.5 rounded-full font-medium">{kelas.find(k => k.id === m.kelas_id)?.nama_kelas}</span>
                <p className="text-sm text-muted mt-1">{m.deskripsi}</p>
                <p className="text-xs text-charcoal-40 mt-2">Diupload: {new Date(m.created_at).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => confirm('Hapus materi ini?') && deleteMateri(m.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors bg-cream border border-borderlight rounded-md">
                <Trash2 size={18} /> Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center p-4 z-50">
          <div className="card-std p-6 w-full max-w-md bg-cream shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">Upload Materi Baru</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Judul Materi</label>
                <input 
                  type="text" required
                  className="input-std w-full"
                  value={editData?.judul || ''}
                  onChange={e => setEditData({...editData, judul: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Deskripsi Singkat</label>
                <textarea 
                  className="input-std w-full h-24 resize-none"
                  value={editData?.deskripsi || ''}
                  onChange={e => setEditData({...editData, deskripsi: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">File Dokumen (Simulasi)</label>
                <input 
                  type="file" 
                  className="w-full text-sm text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-charcoal file:text-cream hover:file:bg-charcoal/80 cursor-pointer"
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
              <div className="flex gap-2 justify-end mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="btn-ghost">Batal</button>
                <button type="submit" className="btn-primary">Upload</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
