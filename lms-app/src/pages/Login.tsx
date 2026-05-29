import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, LogIn, AlertCircle } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Login() {
  const navigate = useNavigate();
  const { users, setCurrentUser } = useData();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const foundUser = users.find(u => u.username === username && u.password === password);

    if (foundUser) {
      setCurrentUser(foundUser);
      if (foundUser.role === 'admin') navigate('/admin');
      else if (foundUser.role === 'guru') navigate('/guru');
      else navigate('/siswa');
    } else {
      setError('Username atau password salah!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-charcoal text-cream mb-6">
            <BookOpen size={32} />
          </div>
          <h1 className="text-3xl font-semibold tracking-tighter text-charcoal">
            LMS Informatika
          </h1>
          <p className="text-muted mt-2">Masuk untuk melanjutkan ke akun Anda.</p>
        </div>

        <div className="card-std p-8 bg-cream shadow-2xl animate-in slide-in-bottom-4 duration-700">
          {error && (
            <div className="mb-6 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg flex items-center gap-2 text-sm font-medium">
              <AlertCircle size={18} /> {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-charcoal">Username</label>
              <input 
                type="text" 
                required
                className="input-std w-full"
                placeholder="Masukkan username Anda"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1.5 text-charcoal">Password</label>
              <input 
                type="password" 
                required
                className="input-std w-full"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full flex justify-center items-center gap-2 mt-8 py-3 text-base"
            >
              Masuk Sekarang <LogIn size={18} />
            </button>
          </form>
          
          {/* <div className="mt-8 pt-6 border-t border-borderlight text-center text-sm text-muted">
            <p>Untuk mencoba sistem, gunakan akun berikut:</p>
            <div className="mt-3 flex justify-center gap-4 text-xs">
              <div className="text-left"><span className="font-semibold text-charcoal">Admin:</span> admin/admin123</div>
              <div className="text-left"><span className="font-semibold text-charcoal">Guru:</span> guru/guru123</div>
              <div className="text-left"><span className="font-semibold text-charcoal">Siswa:</span> siswa/siswa123</div>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}
