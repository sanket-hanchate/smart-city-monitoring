import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../../redux/slices/authSlice';
import { Building2, Lock, Mail, User, ShieldAlert, KeyRound, Loader2, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) {
      const role = result.payload.user.role;
      if (role === 'Supervisor') navigate('/supervisor');
      else if (role === 'Officer' || role === 'Admin') navigate('/officer');
      else navigate('/dashboard');
    }
  };

  const handlePresetLogin = (presetEmail, presetPass) => {
    setEmail(presetEmail);
    setPassword(presetPass);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        
        {/* Card Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-blue-500 flex items-center justify-center mx-auto shadow-xl shadow-brand-500/25">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-100">Smart City Portal Sign In</h2>
          <p className="text-xs text-slate-400">Access Citizen Services, Supervisor Queue & Officer Analytics</p>
        </div>

        {/* Login Form */}
        <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-800 space-y-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@smartcity.gov.in"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-300">Password</label>
                <Link to="/forgot-password" className="text-[11px] font-semibold text-brand-400 hover:text-brand-300">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-100 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-blue-500 hover:from-brand-500 hover:to-blue-400 text-white font-bold text-xs shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Sign Into Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Preset Accounts */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase text-center tracking-wider mb-2">
              Quick Role Test Logins
            </p>
            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <button
                type="button"
                onClick={() => handlePresetLogin('citizen@gmail.com', 'Citizen@123')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-emerald-400 font-semibold text-left transition-colors"
              >
                1. Citizen Login
              </button>
              <button
                type="button"
                onClick={() => handlePresetLogin('sup.water@smartcity.gov.in', 'Supervisor@123')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-amber-400 font-semibold text-left transition-colors"
              >
                2. Supervisor Login
              </button>
              <button
                type="button"
                onClick={() => handlePresetLogin('officer@smartcity.gov.in', 'Officer@123')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-purple-400 font-semibold text-left transition-colors"
              >
                3. Officer Login
              </button>
              <button
                type="button"
                onClick={() => handlePresetLogin('admin@smartcity.gov.in', 'Admin@123')}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-rose-400 font-semibold text-left transition-colors"
              >
                4. Admin Login
              </button>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">
          Don't have a citizen account?{' '}
          <Link to="/signup" className="font-bold text-brand-400 hover:text-brand-300">
            Register Citizen Account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
