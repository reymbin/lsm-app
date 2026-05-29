import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import GuruDashboard from './pages/guru/GuruDashboard';
import SiswaDashboard from './pages/siswa/SiswaDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cream text-charcoal font-sans flex flex-col">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/guru/*" element={<GuruDashboard />} />
          <Route path="/siswa/*" element={<SiswaDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
