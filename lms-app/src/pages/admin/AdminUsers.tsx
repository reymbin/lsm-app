import { useState } from 'react';
import { useData } from '../../context/DataContext';
import type { User, Role } from '../../context/DataContext';
import { Plus, Trash2, Edit2, KeyRound } from 'lucide-react';

export default function AdminUsers() {
  const { users, kelas, addUser, updateUser, deleteUser } = useData();
  const [filterRole, setFilterRole] = useState<'semua' | 'siswa' | 'guru'>('semua');
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<Partial<User> | null>(null);

  const filteredUsers = filterRole === 'semua' ? users : users.filter(u => u.role === filterRole);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData?.id) {
      updateUser(editData.id, editData);
    } else {
      if (editData?.username && editData?.nama_lengkap && editData?.role) {
        addUser({ ...editData, password: '123456' } as Omit<User, 'id'>);
      }
    }
    setShowModal(false);
    setEditData(null);
  };

  const resetPassword = (id: string) => {
    if (confirm("Reset password pengguna ini menjadi '123456'?")) {
      updateUser(id, { password: '123456' });
      alert("Password berhasil direset.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">Kelola Pengguna</h1>
          <p className="text-muted mt-1">Tambah, edit, dan hapus data guru serta siswa.</p>
        </div>
        <button 
          onClick={() => { setEditData({ role: 'siswa' }); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={18} /> Tambah Pengguna
        </button>
      </div>

      <div className="flex gap-2">
        {(['semua', 'siswa', 'guru'] as const).map(role => (
          <button 
            key={role}
            onClick={() => setFilterRole(role)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filterRole === role ? 'bg-charcoal text-cream' : 'bg-cream border border-borderlight text-charcoal hover:bg-charcoal-4'}`}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>

      <div className="card-std overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-borderlight bg-charcoal-4">
              <th className="p-4 font-medium text-charcoal-83">Username</th>
              <th className="p-4 font-medium text-charcoal-83">Nama Lengkap</th>
              <th className="p-4 font-medium text-charcoal-83">Role</th>
              <th className="p-4 font-medium text-charcoal-83 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 && (
              <tr><td colSpan={4} className="p-8 text-center text-muted">Belum ada data.</td></tr>
            )}
            {filteredUsers.map(u => (
              <tr key={u.id} className="border-b border-borderlight hover:bg-charcoal-3 transition-colors">
                <td className="p-4">{u.username}</td>
                <td className="p-4 font-medium">{u.nama_lengkap}</td>
                <td className="p-4 capitalize">
                  <span className={`px-2 py-1 text-xs rounded-md ${u.role === 'guru' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4 flex items-center justify-end gap-2">
                  <button onClick={() => resetPassword(u.id)} className="p-2 text-muted hover:text-charcoal transition-colors" title="Reset Password">
                    <KeyRound size={18} />
                  </button>
                  <button onClick={() => { setEditData(u); setShowModal(true); }} className="p-2 text-muted hover:text-charcoal transition-colors" title="Edit">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => confirm('Hapus pengguna?') && deleteUser(u.id)} className="p-2 text-red-500 hover:text-red-700 transition-colors" title="Hapus">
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
            <h2 className="text-xl font-semibold mb-4">{editData?.id ? 'Edit Pengguna' : 'Tambah Pengguna'}</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
                <input 
                  type="text" required
                  className="input-std w-full"
                  value={editData?.nama_lengkap || ''}
                  onChange={e => setEditData({...editData, nama_lengkap: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Username</label>
                <input 
                  type="text" required
                  className="input-std w-full"
                  value={editData?.username || ''}
                  onChange={e => setEditData({...editData, username: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select 
                  className="input-std w-full"
                  value={editData?.role || 'siswa'}
                  onChange={e => setEditData({...editData, role: e.target.value as Role})}
                >
                  <option value="siswa">Siswa</option>
                  <option value="guru">Guru</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {editData?.role === 'siswa' && (
                <div>
                  <label className="block text-sm font-medium mb-1">Kelas (Khusus Siswa)</label>
                  <select 
                    className="input-std w-full"
                    value={editData?.kelas_id || ''}
                    onChange={e => setEditData({...editData, kelas_id: e.target.value})}
                  >
                    <option value="">Pilih Kelas...</option>
                    {kelas.map(k => (
                      <option key={k.id} value={k.id}>{k.nama_kelas}</option>
                    ))}
                  </select>
                </div>
              )}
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
