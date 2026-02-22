'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Zap, ArrowRight, Mail, Lock, Shield, TrendingUp, FileCheck } from 'lucide-react';

const features = [
  { icon: FileCheck, title: 'GST e-Invoice', desc: 'IRP integrated, IRN generation' },
  { icon: TrendingUp, title: 'Smart Analytics', desc: 'Real-time revenue insights' },
  { icon: Shield, title: 'Secure & Compliant', desc: 'PCI DSS & DPDP ready' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('demo@invoiceflow.in');
  const [password, setPassword] = useState('Demo@1234');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Try real backend first
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        const token = data.token;
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(data.user));
        document.cookie = `auth_token=${token}; path=/; max-age=${7 * 24 * 3600}; SameSite=Lax`;
        router.push('/dashboard');
        return;
      }
    } catch {
      // Backend not running — fall through to demo mode
    }

    // Demo mode: accept any non-empty credentials
    await new Promise(r => setTimeout(r, 800));
    if (email && password) {
      const demoToken = 'demo_token_' + Date.now();
      localStorage.setItem('auth_token', demoToken);
      localStorage.setItem('user', JSON.stringify({ name: 'Mohit Sharma', email, role: 'admin' }));
      document.cookie = `auth_token=${demoToken}; path=/; max-age=${7 * 24 * 3600}; SameSite=Lax`;
      router.push('/dashboard');
    } else {
      setError('Please enter valid credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1E1B4B 0%, #312E81 40%, #4F46E5 100%)' }}
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #818CF8, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #A5B4FC, transparent)' }} />

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
            <Zap size={22} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-none">InvoiceFlow</p>
            <p className="text-indigo-300 text-xs">Pro Edition</p>
          </div>
        </div>

        {/* Middle content */}
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Billing made<br />
            <span className="text-indigo-300">effortlessly smart</span>
          </h2>
          <p className="text-indigo-200 text-base leading-relaxed mb-10">
            The complete GST billing solution for Indian businesses — from e-invoicing to recurring subscriptions.
          </p>

          <div className="space-y-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-xl p-4 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <f.icon size={18} className="text-indigo-200" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{f.title}</p>
                  <p className="text-indigo-300 text-xs">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-3 gap-4 relative z-10">
          {[
            { value: '10K+', label: 'Businesses' },
            { value: '5L+', label: 'Invoices' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-indigo-300 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-app-bg">
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <p className="text-gray-900 font-bold text-xl">InvoiceFlow Pro</p>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back 👋</h1>
            <p className="text-gray-500 text-sm">Sign in to your account to continue</p>
          </div>

          <div className="card p-6">
            {/* Demo credentials notice */}
            <div className="mb-5 p-3 rounded-xl bg-indigo-50 border border-indigo-100 flex items-start gap-2">
              <Shield size={14} className="text-indigo-500 flex-shrink-0 mt-0.5" />
              <p className="text-indigo-700 text-xs">
                <strong>Demo:</strong> Email and password pre-filled. Click Sign In to explore.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    className="input pl-10"
                    placeholder="you@business.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="label mb-0">Password</label>
                  <Link href="#" className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    className="input pl-10 pr-10"
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs text-danger-500 bg-danger-50 px-3 py-2 rounded-lg border border-danger-100">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full btn-lg justify-center gap-2 mt-2"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In
                    <ArrowRight size={16} />
                  </span>
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-indigo-600 font-semibold hover:text-indigo-700">
                  Create free account
                </Link>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            By signing in, you agree to our{' '}
            <Link href="#" className="text-indigo-600 hover:underline">Terms</Link>
            {' '}and{' '}
            <Link href="#" className="text-indigo-600 hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
