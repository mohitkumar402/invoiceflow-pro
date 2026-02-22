'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Zap, ArrowRight, Mail, Lock, User, Building2, Phone, CheckCircle2 } from 'lucide-react';

const steps = ['Account', 'Business', 'GST Setup'];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '',
    businessName: '', businessType: 'PROPRIETORSHIP',
    gstin: '', pan: '', state: '27',
  });

  const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center p-6">
      <div className="w-full max-w-[480px]">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Zap size={20} className="text-white" />
          </div>
          <p className="text-gray-900 font-bold text-xl">InvoiceFlow Pro</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  i < step ? 'bg-success-500 text-white' :
                  i === step ? 'bg-gradient-primary text-white shadow-glow' :
                  'bg-gray-200 text-gray-500'
                }`}>
                  {i < step ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-indigo-600' : 'text-gray-400'}`}>
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-8 h-0.5 rounded-full ${i < step ? 'bg-success-400' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {step === 0 ? 'Create your account' : step === 1 ? 'Business details' : 'GST configuration'}
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            {step === 0 ? 'Step 1 of 3 — Personal information' :
             step === 1 ? 'Step 2 of 3 — Business information' :
             'Step 3 of 3 — GST & compliance setup'}
          </p>

          <div className="space-y-4">
            {step === 0 && (
              <>
                <div>
                  <label className="label">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input className="input pl-10" placeholder="Mohit Sharma" value={form.name} onChange={e => update('name', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" className="input pl-10" placeholder="you@business.com" value={form.email} onChange={e => update('email', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input className="input pl-10" placeholder="9876543210" value={form.phone} onChange={e => update('phone', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="label">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={showPwd ? 'text' : 'password'} className="input pl-10 pr-10" placeholder="Min. 8 characters" value={form.password} onChange={e => update('password', e.target.value)} />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div>
                  <label className="label">Business / Company Name</label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input className="input pl-10" placeholder="Your Business Name Pvt Ltd" value={form.businessName} onChange={e => update('businessName', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="label">Business Type</label>
                  <select className="select" value={form.businessType} onChange={e => update('businessType', e.target.value)}>
                    <option value="PROPRIETORSHIP">Sole Proprietorship</option>
                    <option value="PARTNERSHIP">Partnership Firm</option>
                    <option value="LLP">LLP</option>
                    <option value="PVT_LTD">Private Limited</option>
                    <option value="PUBLIC_LTD">Public Limited</option>
                  </select>
                </div>
                <div>
                  <label className="label">PAN Number</label>
                  <input className="input" placeholder="ABCDE1234F" value={form.pan} onChange={e => update('pan', e.target.value.toUpperCase())} maxLength={10} />
                </div>
                <div>
                  <label className="label">State</label>
                  <select className="select" value={form.state} onChange={e => update('state', e.target.value)}>
                    <option value="27">Maharashtra</option>
                    <option value="07">Delhi</option>
                    <option value="29">Karnataka</option>
                    <option value="33">Tamil Nadu</option>
                    <option value="06">Haryana</option>
                    <option value="09">Uttar Pradesh</option>
                    <option value="24">Gujarat</option>
                  </select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 mb-2">
                  <p className="text-indigo-700 text-xs font-medium mb-1">GST Registration</p>
                  <p className="text-indigo-500 text-xs">If you have GSTIN, your invoices will be GST-compliant with e-invoice (IRP) support.</p>
                </div>
                <div>
                  <label className="label">GSTIN (Optional)</label>
                  <input className="input font-mono" placeholder="27AABCT1234Z1Z5" value={form.gstin} onChange={e => update('gstin', e.target.value.toUpperCase())} maxLength={15} />
                  <p className="text-xs text-gray-400 mt-1">Leave empty if not registered for GST</p>
                </div>
                <div className="pt-2">
                  <p className="text-sm font-semibold text-gray-700 mb-3">What you get:</p>
                  <div className="space-y-2.5">
                    {[
                      'GST-compliant tax invoices',
                      'e-Invoice with IRP integration (IRN + QR)',
                      'GSTR-1 mapping & export',
                      'Automated payment reminders',
                      'Recurring billing & subscriptions',
                    ].map(f => (
                      <div key={f} className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-success-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <button
            onClick={handleNext}
            disabled={loading}
            className="btn btn-primary w-full btn-lg justify-center gap-2 mt-6"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Setting up your account...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                {step === 2 ? 'Create Account' : 'Continue'}
                <ArrowRight size={16} />
              </span>
            )}
          </button>

          {step > 0 && (
            <button onClick={() => setStep(step - 1)} className="btn btn-ghost w-full justify-center mt-2 text-sm">
              ← Back
            </button>
          )}

          {step === 0 && (
            <p className="text-center text-sm text-gray-500 mt-4">
              Already have an account?{' '}
              <Link href="/login" className="text-indigo-600 font-semibold hover:text-indigo-700">
                Sign in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
