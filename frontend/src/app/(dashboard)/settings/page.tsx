'use client';

import { useState } from 'react';
import {
  Building2, CreditCard, Bell, Lock, FileText,
  Save, Upload, CheckCircle2, Zap, Globe, Palette,
  Mail, Phone, MapPin, Shield, ChevronRight, Plug
} from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { key: 'business', label: 'Business Profile', icon: Building2 },
  { key: 'gst', label: 'GST & Compliance', icon: FileText },
  { key: 'invoice', label: 'Invoice Settings', icon: FileText },
  { key: 'payments', label: 'Payments & Gateway', icon: CreditCard },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'security', label: 'Security', icon: Lock },
  { key: 'integrations', label: 'Integrations', icon: Plug },
];

function SettingRow({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between py-4 border-b border-gray-50 last:border-0">
      <div className="flex-1 min-w-0 pr-4">
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ label, defaultChecked = false }: { label?: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className={cn('w-11 h-6 rounded-full transition-all duration-300 relative flex-shrink-0', on ? 'bg-indigo-500' : 'bg-gray-200')}
      title={on ? 'On' : 'Off'}
    >
      <div className={cn(
        'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-300',
        on ? 'left-5' : 'left-0.5'
      )} />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('business');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Configure your business profile and preferences</p>
        </div>
        <button onClick={handleSave} className="btn btn-primary btn-sm">
          {saved ? (
            <><CheckCircle2 size={14} />Saved!</>
          ) : (
            <><Save size={14} />Save Changes</>
          )}
        </button>
      </div>

      <div className="flex gap-5">
        {/* Sidebar nav */}
        <div className="w-56 flex-shrink-0">
          <div className="card p-2 sticky top-20">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left',
                  activeTab === tab.key
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                )}
              >
                <tab.icon size={16} className={activeTab === tab.key ? 'text-indigo-600' : 'text-gray-400'} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Business Profile */}
          {activeTab === 'business' && (
            <>
              <div className="card p-5">
                <h3 className="text-base font-bold text-gray-900 mb-5">Business Information</h3>
                {/* Logo Upload */}
                <div className="flex items-center gap-5 mb-6 pb-5 border-b border-gray-100">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                    <Building2 size={32} className="text-white" />
                  </div>
                  <div>
                    <button className="btn btn-secondary btn-sm">
                      <Upload size={13} />
                      Upload Logo
                    </button>
                    <p className="text-xs text-gray-400 mt-2">PNG or JPG, max 1MB. Recommended: 200×200px</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Business Name *</label>
                    <input className="input" defaultValue="InvoiceFlow Pro Ltd" />
                  </div>
                  <div>
                    <label className="label">Business Type</label>
                    <select className="select">
                      <option>Private Limited</option>
                      <option>LLP</option>
                      <option>Proprietorship</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Email Address *</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input className="input pl-9" defaultValue="billing@invoiceflow.in" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Phone Number *</label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input className="input pl-9" defaultValue="+91 98765 43210" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Website</label>
                    <div className="relative">
                      <Globe size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input className="input pl-9" defaultValue="https://invoiceflow.in" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Currency</label>
                    <select className="select">
                      <option value="INR">INR — Indian Rupee (₹)</option>
                      <option value="USD">USD — US Dollar ($)</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="label">Registered Address</label>
                    <input className="input" defaultValue="402, Tech Park, Andheri East, Mumbai, Maharashtra - 400001" />
                  </div>
                </div>
              </div>

              {/* Bank Details */}
              <div className="card p-5">
                <h3 className="text-base font-bold text-gray-900 mb-5">Bank Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Bank Name</label>
                    <input className="input" defaultValue="HDFC Bank" />
                  </div>
                  <div>
                    <label className="label">Account Name</label>
                    <input className="input" defaultValue="InvoiceFlow Pro Ltd" />
                  </div>
                  <div>
                    <label className="label">Account Number</label>
                    <input className="input font-mono" defaultValue="5012345671234" />
                  </div>
                  <div>
                    <label className="label">IFSC Code</label>
                    <input className="input font-mono" defaultValue="HDFC0001234" />
                  </div>
                  <div>
                    <label className="label">UPI ID</label>
                    <input className="input" defaultValue="invoiceflow@hdfcbank" />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* GST Settings */}
          {activeTab === 'gst' && (
            <div className="card p-5">
              <h3 className="text-base font-bold text-gray-900 mb-5">GST & Compliance Settings</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">GSTIN *</label>
                  <input className="input font-mono" defaultValue="27AABCT1234Z1Z5" />
                  <p className="text-xs text-success-600 mt-1 flex items-center gap-1">
                    <CheckCircle2 size={11} />
                    Verified with GSTN
                  </p>
                </div>
                <div>
                  <label className="label">PAN Number</label>
                  <input className="input font-mono" defaultValue="AABCT1234Z" />
                </div>
                <div>
                  <label className="label">State</label>
                  <select className="select">
                    <option>Maharashtra (27)</option>
                    <option>Delhi (07)</option>
                    <option>Karnataka (29)</option>
                  </select>
                </div>
                <div>
                  <label className="label">Registration Type</label>
                  <select className="select">
                    <option>Regular Taxpayer</option>
                    <option>Composition Scheme</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 space-y-1">
                <SettingRow label="e-Invoice (IRP) Integration" desc="Auto-generate IRN and QR code for invoices above ₹5 Crore">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="e-Way Bill Integration" desc="Auto-link e-Way bill for shipments above ₹50,000">
                  <Toggle />
                </SettingRow>
                <SettingRow label="Auto GSTR-1 Mapping" desc="Automatically categorize invoices for GSTR-1 filing">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Reverse Charge Mechanism" desc="Apply RCM on eligible expenses">
                  <Toggle />
                </SettingRow>
              </div>

              <div className="mt-5 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={15} className="text-indigo-600" />
                  <p className="text-sm font-semibold text-indigo-700">IRP Sandbox Mode Active</p>
                </div>
                <p className="text-xs text-indigo-500">Currently connected to IRP Sandbox. Switch to Production for live e-invoicing.</p>
                <button className="btn btn-sm mt-3" style={{ background: '#4F46E5', color: '#fff' }}>Switch to Production</button>
              </div>
            </div>
          )}

          {/* Invoice Settings */}
          {activeTab === 'invoice' && (
            <div className="card p-5">
              <h3 className="text-base font-bold text-gray-900 mb-5">Invoice Configuration</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <div>
                  <label className="label">Invoice Prefix</label>
                  <input className="input" defaultValue="INV" />
                </div>
                <div>
                  <label className="label">Starting Number</label>
                  <input type="number" className="input" defaultValue="1" />
                </div>
                <div>
                  <label className="label">Invoice Template</label>
                  <select className="select">
                    <option>Modern (Default)</option>
                    <option>Classic</option>
                    <option>Minimal</option>
                    <option>Bold</option>
                  </select>
                </div>
                <div>
                  <label className="label">Default Payment Terms</label>
                  <select className="select">
                    <option value="30">Net 30</option>
                    <option value="15">Net 15</option>
                    <option value="7">Net 7</option>
                    <option value="0">Due on Receipt</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <SettingRow label="Auto-generate e-Invoice" desc="Submit to IRP automatically when invoice is sent">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Round off totals" desc="Round invoice total to nearest rupee">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Show bank details on invoice" desc="Display bank account on invoice PDF">
                  <Toggle defaultChecked />
                </SettingRow>
                <SettingRow label="Digital signature on PDF" desc="Add digital signature to invoice PDFs">
                  <Toggle />
                </SettingRow>
              </div>

              <div className="mt-5">
                <label className="label">Default Notes</label>
                <textarea className="input resize-none" rows={2} defaultValue="Thank you for your business! We appreciate your prompt payment." />
              </div>
              <div className="mt-3">
                <label className="label">Default Terms & Conditions</label>
                <textarea className="input resize-none" rows={3} defaultValue="1. Payment is due within the specified payment terms.&#10;2. Late payment charges of 2% per month will be applied after due date.&#10;3. This invoice is subject to jurisdiction of Mumbai courts." />
              </div>
            </div>
          )}

          {/* Payments */}
          {activeTab === 'payments' && (
            <div className="space-y-4">
              {[
                { name: 'Razorpay', desc: 'Accept UPI, cards, net banking. India\'s leading payment gateway.', logo: '⚡', connected: true, color: '#2c73d2' },
                { name: 'PayU', desc: 'Multiple payment options including EMI and wallets.', logo: '💳', connected: false, color: '#FF6B35' },
                { name: 'Cashfree', desc: 'Modern payment solutions with UPI autopay support.', logo: '🏦', connected: false, color: '#00C896' },
                { name: 'Stripe', desc: 'International payments for global customers.', logo: '🌐', connected: false, color: '#635BFF' },
              ].map(gw => (
                <div key={gw.name} className="card p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 bg-gray-100">
                    {gw.logo}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-gray-900">{gw.name}</p>
                      {gw.connected && <span className="badge badge-success text-[10px]"><CheckCircle2 size={9} />Connected</span>}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{gw.desc}</p>
                  </div>
                  <button className={cn(
                    'btn btn-sm flex-shrink-0',
                    gw.connected ? 'btn-secondary' : 'btn-primary'
                  )}>
                    {gw.connected ? 'Configure' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="card p-5">
              <h3 className="text-base font-bold text-gray-900 mb-2">Notification Preferences</h3>
              <p className="text-sm text-gray-400 mb-5">Choose when and how you receive notifications</p>

              {[
                { label: 'Payment Received', desc: 'When a customer makes a payment', email: true, sms: true },
                { label: 'Invoice Overdue', desc: 'When an invoice passes its due date', email: true, sms: false },
                { label: 'Auto Payment Reminder', desc: 'Automatic reminders sent to customers', email: true, sms: true },
                { label: 'e-Invoice Status', desc: 'IRN generation success/failure from IRP', email: true, sms: false },
                { label: 'New Customer', desc: 'When a new customer is added', email: false, sms: false },
                { label: 'Low Stock Alert', desc: 'Product inventory below threshold', email: true, sms: false },
              ].map(n => (
                <div key={n.label} className="flex items-start justify-between py-4 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{n.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{n.desc}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Toggle defaultChecked={n.email} />
                      <span className="text-xs text-gray-500">Email</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Toggle defaultChecked={n.sms} />
                      <span className="text-xs text-gray-500">SMS</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Reminder Schedule</label>
                  <select className="select">
                    <option>3 days before due</option>
                    <option>1 day before due</option>
                    <option>On due date</option>
                    <option>1 day after due</option>
                  </select>
                </div>
                <div>
                  <label className="label">Escalation (Overdue)</label>
                  <select className="select">
                    <option>Every 3 days</option>
                    <option>Every 7 days</option>
                    <option>Once only</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="card p-5">
                <h3 className="text-base font-bold text-gray-900 mb-5">Security Settings</h3>
                <div className="space-y-1">
                  <SettingRow label="Two-Factor Authentication" desc="Add extra security with OTP via SMS or authenticator app">
                    <button className="btn btn-primary btn-sm">Enable 2FA</button>
                  </SettingRow>
                  <SettingRow label="Session Timeout" desc="Automatically logout after period of inactivity">
                    <select className="select w-36 text-sm py-2">
                      <option>30 minutes</option>
                      <option>1 hour</option>
                      <option>4 hours</option>
                      <option>8 hours</option>
                    </select>
                  </SettingRow>
                  <SettingRow label="Audit Log" desc="Track all user actions and changes">
                    <Toggle defaultChecked />
                  </SettingRow>
                  <SettingRow label="IP Whitelist" desc="Restrict access to specific IP addresses">
                    <Toggle />
                  </SettingRow>
                  <SettingRow label="Data Encryption" desc="End-to-end encryption for all stored data">
                    <span className="badge badge-success"><CheckCircle2 size={11} />Active</span>
                  </SettingRow>
                </div>
              </div>
              <div className="card p-5">
                <h3 className="text-base font-bold text-gray-900 mb-4">Change Password</h3>
                <div className="space-y-3 max-w-sm">
                  <div>
                    <label className="label">Current Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="label">New Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <div>
                    <label className="label">Confirm Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                  <button className="btn btn-primary btn-sm mt-2">Update Password</button>
                </div>
              </div>
            </div>
          )}

          {/* Integrations */}
          {activeTab === 'integrations' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Tally ERP', desc: 'Sync invoices and payments with Tally', icon: '🏢', connected: false },
                { name: 'Zoho Books', desc: 'Two-way sync with Zoho accounting', icon: '📊', connected: false },
                { name: 'Google Sheets', desc: 'Export data to Google Sheets automatically', icon: '📄', connected: true },
                { name: 'WhatsApp Business', desc: 'Send invoices and reminders via WhatsApp', icon: '💬', connected: true },
                { name: 'Slack', desc: 'Get payment notifications in Slack channels', icon: '🔔', connected: false },
                { name: 'AWS S3', desc: 'Backup invoices to cloud storage', icon: '☁️', connected: false },
              ].map(int => (
                <div key={int.name} className="card p-5 flex items-start gap-4 hover:shadow-card-hover transition-all">
                  <div className="text-3xl flex-shrink-0">{int.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-sm text-gray-900">{int.name}</p>
                      {int.connected && <span className="badge badge-success text-[10px]"><CheckCircle2 size={9} />Connected</span>}
                    </div>
                    <p className="text-xs text-gray-500">{int.desc}</p>
                    <button className={cn('btn btn-sm mt-3 text-xs', int.connected ? 'btn-secondary' : 'btn-ghost border border-gray-200')}>
                      {int.connected ? 'Disconnect' : 'Connect →'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
