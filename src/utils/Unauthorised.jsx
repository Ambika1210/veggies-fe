import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const Unauthorised = () => {
  let token = localStorage.getItem('token');
  if (token) {
    try {
      token = JSON.parse(token);
    } catch {
      // ignore
    }
  }

  if (!token || token === 'null' || token === 'undefined') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 text-rose-600">
            Error 403
          </span>
          <h1 className="text-2xl font-bold text-[#0F172A]">Access Denied</h1>
          <p className="text-sm text-slate-500">
            You do not have permission to view this page. Please contact your administrator if you
            believe this is a mistake.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default Unauthorised;
