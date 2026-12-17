import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Eye, EyeOff, Loader2, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { login } from '../../auth/services/authService';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = await login({ email: email.trim(), password });
      const role = payload?.user?.role;

      switch (role) {
        case 'SUPER_ADMIN':
          navigate('/admin/stores');
          break;
        case 'ADMIN':
          navigate('/vendor-dashboard');
          break;
        default:
          localStorage.removeItem('token');
          localStorage.removeItem('role');
          localStorage.removeItem('user');
          setError('Access denied. Invalid role.');
          setLoading(false);
          return;
      }
    } catch (err) {
      setError(err?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      {/* Left Section: Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#123C2C] text-white flex-col justify-between p-12 relative overflow-hidden">
        <div className="flex items-center gap-3 z-10">
          <div className="w-10 h-10 rounded-xl bg-[#15803D] flex items-center justify-center shadow-sm">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight">Veggies B2B</span>
            <span className="block text-[11px] text-emerald-300/80 uppercase tracking-wider font-semibold">
              Marketplace Control
            </span>
          </div>
        </div>

        <div className="max-w-md space-y-5 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-emerald-200 text-xs font-medium border border-white/10">
            <ShieldCheck className="w-4 h-4" />
            <span>Enterprise Admin Portal</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight leading-tight">
            Manage your marketplace.
          </h1>
          <p className="text-emerald-100/80 text-base leading-relaxed">
            Centralized governance for your B2B vegetable supply chain. Manage platform administrators, vendor accounts, and role-based access from one unified console.
          </p>
        </div>

        <div className="text-xs text-emerald-200/60 z-10">
          © {new Date().getFullYear()} Veggies B2B Platform. All rights reserved.
        </div>
      </div>

      {/* Right Section: Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 space-y-6">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-lg bg-[#15803D] flex items-center justify-center text-white">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-[#0F172A]">Veggies B2B</span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Admin Login</h2>
            <p className="text-sm text-slate-500 mt-1">
              Sign in with your Super Admin credentials to continue.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 bg-rose-50 text-rose-700 border border-rose-200 px-3.5 py-2.5 rounded-xl text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: '' });
                }}
                placeholder="superadmin@veggies.com"
                className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 transition ${
                  fieldErrors.email
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                    : 'border-slate-200 focus:ring-[#15803D]/20 focus:border-[#15803D]'
                }`}
              />
              {fieldErrors.email && (
                <p className="text-xs text-rose-600 mt-1">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors({ ...fieldErrors, password: '' });
                  }}
                  placeholder="Enter your password"
                  className={`w-full px-3.5 py-2.5 pr-10 text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 transition ${
                    fieldErrors.password
                      ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500'
                      : 'border-slate-200 focus:ring-[#15803D]/20 focus:border-[#15803D]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-rose-600 mt-1">{fieldErrors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
