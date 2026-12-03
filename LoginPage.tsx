import { useState } from 'react';
import { Building2, Eye, EyeOff, ChevronLeft, Shield, Users, User } from 'lucide-react';
import { useApp } from '../store/AppContext';
import type { UserRole } from '../types';

interface RoleCard {
  role: UserRole;
  label: string;
  email: string;
  password: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  border: string;
  desc: string;
}

const roles: RoleCard[] = [
  { role: 'admin', label: 'Admin', email: 'admin@hostel.com', password: 'admin123', icon: <Shield size={22} />, color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', desc: 'Full system access' },
  { role: 'warden', label: 'Warden', email: 'warden@hostel.com', password: 'warden123', icon: <Users size={22} />, color: 'text-indigo-700', bg: 'bg-indigo-50', border: 'border-indigo-200', desc: 'Hostel supervision' },
  { role: 'student', label: 'Student', email: 'student@hostel.com', password: 'student123', icon: <User size={22} />, color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', desc: 'Room & services' },
];

export default function LoginPage() {
  const { login, navigate } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [email, setEmail] = useState('admin@hostel.com');
  const [password, setPassword] = useState('admin123');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (r: RoleCard) => {
    setSelectedRole(r.role);
    setEmail(r.email);
    setPassword(r.password);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const success = login(email, password);
    if (!success) setError('Invalid email or password. Please try again.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-[520px] bg-[#0f172a] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 to-indigo-900/40" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(148,163,184,0.4) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 flex flex-col flex-1 px-12 py-12">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-11 h-11 bg-blue-500 rounded-xl flex items-center justify-center">
              <Building2 size={24} />
            </div>
            <div>
              <p className="font-bold leading-tight">Smart Hostel</p>
              <p className="text-xs text-white/50 leading-tight">Room Allocation System</p>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-4xl font-bold leading-tight mb-4">Welcome Back<br />to Your Hostel</h2>
            <p className="text-gray-300 text-base leading-relaxed mb-10">Login to access your personalized dashboard with real-time hostel management features.</p>
            <div className="space-y-4">
              {[
                { label: 'Smart Room Allocation', desc: 'Automatic gender-based room assignment' },
                { label: 'Real-Time Dashboard', desc: 'Live occupancy and payment tracking' },
                { label: 'Complaint Management', desc: 'Raise and track complaints instantly' },
              ].map(f => (
                <div key={f.label} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-blue-500/30 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-400 rounded-full" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{f.label}</p>
                    <p className="text-xs text-gray-400">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
            <p className="text-xs text-gray-300 mb-3 font-semibold uppercase tracking-wider">Demo Credentials</p>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex justify-between"><span>Admin:</span><span className="font-mono text-white">admin@hostel.com / admin123</span></div>
              <div className="flex justify-between"><span>Warden:</span><span className="font-mono text-white">warden@hostel.com / warden123</span></div>
              <div className="flex justify-between"><span>Student:</span><span className="font-mono text-white">student@hostel.com / student123</span></div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-blue-300 font-semibold">BCA Semester 3 Summer Internship Project (SIP)</p>
              <p className="text-xs text-gray-500 mt-0.5">Department of Computer Applications · Marwadi University</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-md">
          <button onClick={() => navigate('landing')} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-8 transition-colors">
            <ChevronLeft size={16} /> Back to Home
          </button>

          <h1 className="text-3xl font-bold text-gray-900 mb-1">Sign In</h1>
          <p className="text-gray-500 text-sm mb-8">Select your role and enter your credentials</p>

          {/* Role selector */}
          <div className="grid grid-cols-3 gap-3 mb-7">
            {roles.map(r => (
              <button key={r.role} onClick={() => handleRoleSelect(r)}
                className={`flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-all ${selectedRole === r.role ? `${r.border} ${r.bg} shadow-sm` : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                <div className={`${selectedRole === r.role ? r.color : 'text-gray-400'}`}>{r.icon}</div>
                <p className={`text-sm font-semibold ${selectedRole === r.role ? r.color : 'text-gray-600'}`}>{r.label}</p>
                <p className="text-xs text-gray-400">{r.desc}</p>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 text-sm transition-all" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full px-4 py-3 pr-11 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 text-sm transition-all" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3">{error}</div>
            )}

            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm shadow-blue-200 flex items-center justify-center gap-2">
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing In...</>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-700 font-medium mb-2">Quick Demo — Click a role above to auto-fill:</p>
            <p className="text-xs text-blue-600">Credentials are pre-filled for the selected role</p>
          </div>
        </div>
      </div>
    </div>
  );
}
