import { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';

export type Role = 'admin' | 'guru' | 'siswa';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: Role;
  nama_lengkap: string;
  kelas_id?: string; // Khusus Siswa
}

export interface Kelas {
  id: string;
  nama_kelas: string;
}

export interface TahunAjaran {
  id: string;
  nama_tahun: string;
  semester: 'Ganjil' | 'Genap';
  is_active: boolean;
}

export interface Materi {
  id: string;
  guru_id: string;
  kelas_id: string;
  judul: string;
  deskripsi: string;
  file_url: string;
  created_at: string;
}

export interface Tugas {
  id: string;
  guru_id: string;
  kelas_id: string;
  judul: string;
  deskripsi: string;
  deadline_date: string;
  is_published: boolean;
}

export interface Pengumpulan {
  id: string;
  tugas_id: string;
  siswa_id: string;
  file_jawaban: string;
  nilai: number | null;
  feedback_guru: string;
  submitted_at: string;
}

interface DataContextType {
  currentUser: User | null;
  setCurrentUser: (u: User | null) => void;
  users: User[];
  kelas: Kelas[];
  tahunAjaran: TahunAjaran[];
  materi: Materi[];
  tugas: Tugas[];
  pengumpulan: Pengumpulan[];
  
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  
  addKelas: (k: Omit<Kelas, 'id'>) => void;
  updateKelas: (id: string, data: Partial<Kelas>) => void;
  deleteKelas: (id: string) => void;
  
  addTahunAjaran: (t: Omit<TahunAjaran, 'id'>) => void;
  updateTahunAjaran: (id: string, data: Partial<TahunAjaran>) => void;
  deleteTahunAjaran: (id: string) => void;
  setActiveTahunAjaran: (id: string) => void;

  addMateri: (m: Omit<Materi, 'id' | 'created_at'>) => void;
  deleteMateri: (id: string) => void;

  addTugas: (t: Omit<Tugas, 'id'>) => void;
  updateTugas: (id: string, data: Partial<Tugas>) => void;
  deleteTugas: (id: string) => void;

  addPengumpulan: (p: Omit<Pengumpulan, 'id' | 'submitted_at'>) => void;
  updatePengumpulan: (id: string, data: Partial<Pengumpulan>) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([
    { id: 'admin-1', username: 'admin', password: 'admin123', role: 'admin', nama_lengkap: 'Administrator' },
    { id: 'guru-1', username: 'guru', password: 'guru123', role: 'guru', nama_lengkap: 'Guru Informatika' },
    { id: 'siswa-1', username: 'siswa', password: 'siswa123', role: 'siswa', nama_lengkap: 'Siswa Teladan', kelas_id: 'k1' },
  ]);

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [kelas, setKelas] = useState<Kelas[]>([
    { id: 'k1', nama_kelas: 'XI IPA 2' }
  ]);
  const [tahunAjaran, setTahunAjaran] = useState<TahunAjaran[]>([]);
  const [materi, setMateri] = useState<Materi[]>([]);
  const [tugas, setTugas] = useState<Tugas[]>([]);
  const [pengumpulan, setPengumpulan] = useState<Pengumpulan[]>([]);

  const addUser = (u: Omit<User, 'id'>) => setUsers([...users, { ...u, id: Math.random().toString(36).substr(2, 9) }]);
  const updateUser = (id: string, data: Partial<User>) => setUsers(users.map(u => u.id === id ? { ...u, ...data } : u));
  const deleteUser = (id: string) => setUsers(users.filter(u => u.id !== id));

  const addKelas = (k: Omit<Kelas, 'id'>) => setKelas([...kelas, { ...k, id: Math.random().toString(36).substr(2, 9) }]);
  const updateKelas = (id: string, data: Partial<Kelas>) => setKelas(kelas.map(k => k.id === id ? { ...k, ...data } : k));
  const deleteKelas = (id: string) => setKelas(kelas.filter(k => k.id !== id));

  const addTahunAjaran = (t: Omit<TahunAjaran, 'id'>) => setTahunAjaran([...tahunAjaran, { ...t, id: Math.random().toString(36).substr(2, 9) }]);
  const updateTahunAjaran = (id: string, data: Partial<TahunAjaran>) => setTahunAjaran(tahunAjaran.map(t => t.id === id ? { ...t, ...data } : t));
  const deleteTahunAjaran = (id: string) => setTahunAjaran(tahunAjaran.filter(t => t.id !== id));
  const setActiveTahunAjaran = (id: string) => setTahunAjaran(tahunAjaran.map(t => ({ ...t, is_active: t.id === id })));

  const addMateri = (m: Omit<Materi, 'id' | 'created_at'>) => setMateri([...materi, { ...m, id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString() }]);
  const deleteMateri = (id: string) => setMateri(materi.filter(m => m.id !== id));

  const addTugas = (t: Omit<Tugas, 'id'>) => setTugas([...tugas, { ...t, id: Math.random().toString(36).substr(2, 9) }]);
  const updateTugas = (id: string, data: Partial<Tugas>) => setTugas(tugas.map(t => t.id === id ? { ...t, ...data } : t));
  const deleteTugas = (id: string) => setTugas(tugas.filter(t => t.id !== id));

  const addPengumpulan = (p: Omit<Pengumpulan, 'id' | 'submitted_at'>) => setPengumpulan([...pengumpulan, { ...p, id: Math.random().toString(36).substr(2, 9), submitted_at: new Date().toISOString() }]);
  const updatePengumpulan = (id: string, data: Partial<Pengumpulan>) => setPengumpulan(pengumpulan.map(p => p.id === id ? { ...p, ...data } : p));

  return (
    <DataContext.Provider value={{
      currentUser, setCurrentUser,
      users, kelas, tahunAjaran, materi, tugas, pengumpulan,
      addUser, updateUser, deleteUser,
      addKelas, updateKelas, deleteKelas,
      addTahunAjaran, updateTahunAjaran, deleteTahunAjaran, setActiveTahunAjaran,
      addMateri, deleteMateri,
      addTugas, updateTugas, deleteTugas,
      addPengumpulan, updatePengumpulan
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
