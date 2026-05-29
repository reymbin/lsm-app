import { useData } from '../../context/DataContext';
import { BookOpen, FileText } from 'lucide-react';

export default function SiswaMateri() {
  const { currentUser, materi, users } = useData();

  const getGuruName = (guru_id: string) => users.find(u => u.id === guru_id)?.nama_lengkap || 'Guru';
  const myMateri = materi.filter(m => m.kelas_id === currentUser?.kelas_id);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-semibold tracking-tighter text-charcoal flex items-center gap-2">
          <BookOpen size={28} /> Materi Pelajaran
        </h1>
        <p className="text-muted mt-1">Daftar bahan ajar dan modul yang dapat Anda pelajari.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {myMateri.length === 0 && (
          <div className="col-span-full text-center p-8 text-muted border border-dashed border-borderlight rounded-xl">
            Belum ada materi yang tersedia.
          </div>
        )}
        {myMateri.map(m => (
          <div key={m.id} className="card-std p-5 flex flex-col justify-between">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cream border border-borderlight rounded-md text-charcoal">
                <FileText size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight leading-tight">{m.judul}</h3>
                <p className="text-xs text-charcoal-40 mt-1">Oleh: {getGuruName(m.guru_id)} • {new Date(m.created_at).toLocaleDateString()}</p>
                <p className="text-sm text-muted mt-3">{m.deskripsi}</p>
              </div>
            </div>
            <div className="flex gap-2 justify-end mt-6 border-t border-borderlight pt-4">
              <button className="btn-primary flex items-center gap-2 text-sm">
                Buka Dokumen
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
