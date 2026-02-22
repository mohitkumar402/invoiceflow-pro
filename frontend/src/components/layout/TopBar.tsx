'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search, Bell, Plus, ChevronRight, X,
  FileText, Users, Package, CreditCard, Settings,
  CheckCircle2, AlertCircle, Info
} from 'lucide-react';
import { mockNotifications } from '@/lib/mock-data';
import { timeAgo, cn } from '@/lib/utils';

const breadcrumbMap: Record<string, string> = {
  dashboard: 'Dashboard',
  invoices: 'Invoices',
  new: 'New Invoice',
  customers: 'Customers',
  products: 'Products & Services',
  expenses: 'Expenses',
  payments: 'Payments',
  reports: 'Reports & GST',
  settings: 'Settings',
};

const quickLinks = [
  { href: '/invoices/new', icon: FileText, label: 'New Invoice', color: '#4F46E5' },
  { href: '/customers', icon: Users, label: 'Add Customer', color: '#059669' },
  { href: '/products', icon: Package, label: 'Add Product', color: '#D97706' },
  { href: '/payments', icon: CreditCard, label: 'Record Payment', color: '#E11D48' },
];

const notifIcons = {
  PAYMENT_RECEIVED: CheckCircle2,
  INVOICE_OVERDUE: AlertCircle,
  PAYMENT_REMINDER: Bell,
  IRP_SUCCESS: CheckCircle2,
  IRP_FAILED: AlertCircle,
  SYSTEM: Info,
};

const notifColors = {
  PAYMENT_RECEIVED: '#059669',
  INVOICE_OVERDUE: '#E11D48',
  PAYMENT_REMINDER: '#D97706',
  IRP_SUCCESS: '#059669',
  IRP_FAILED: '#E11D48',
  SYSTEM: '#4F46E5',
};

interface TopBarProps {
  sidebarCollapsed: boolean;
}

export default function TopBar({ sidebarCollapsed }: TopBarProps) {
  const pathname = usePathname();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showQuick, setShowQuick] = useState(false);
  const [search, setSearch] = useState('');

  const unread = mockNotifications.filter(n => !n.isRead).length;

  const pathParts = pathname.split('/').filter(Boolean);
  const breadcrumbs = pathParts.map((part, i) => ({
    label: breadcrumbMap[part] || part,
    href: '/' + pathParts.slice(0, i + 1).join('/'),
    isLast: i === pathParts.length - 1,
  }));

  return (
    <header className="h-[64px] bg-white border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-30" style={{ boxShadow: '0 1px 0 rgba(0,0,0,0.05)' }}>
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0">
        <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 text-sm transition-colors">
          Home
        </Link>
        {breadcrumbs.map((crumb) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            <ChevronRight size={14} className="text-gray-300" />
            {crumb.isLast ? (
              <span className="text-gray-800 text-sm font-semibold">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="text-gray-400 hover:text-gray-600 text-sm transition-colors">
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search invoices, customers..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition-all"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Quick Add */}
        <div className="relative">
          <button
            onClick={() => { setShowQuick(!showQuick); setShowNotifs(false); }}
            className="btn btn-primary btn-sm flex items-center gap-1.5 text-xs"
          >
            <Plus size={14} />
            Quick Add
          </button>
          {showQuick && (
            <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-modal border border-gray-100 overflow-hidden z-50 animate-scale-in">
              <div className="p-2">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setShowQuick(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: link.color + '15' }}>
                      <link.icon size={15} style={{ color: link.color }} />
                    </div>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifs(!showNotifs); setShowQuick(false); }}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-all border border-gray-200"
          >
            <Bell size={17} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-modal border border-gray-100 overflow-hidden z-50 animate-scale-in">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-900">Notifications</h3>
                <div className="flex items-center gap-2">
                  {unread > 0 && (
                    <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:text-indigo-700">
                      Mark all read
                    </span>
                  )}
                  <button onClick={() => setShowNotifs(false)}>
                    <X size={14} className="text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {mockNotifications.map((notif) => {
                  const Icon = notifIcons[notif.type] || Info;
                  const color = notifColors[notif.type] || '#4F46E5';
                  return (
                    <Link
                      key={notif.id}
                      href={notif.link || '#'}
                      onClick={() => setShowNotifs(false)}
                      className={cn(
                        'flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50',
                        !notif.isRead && 'bg-indigo-50/50'
                      )}
                    >
                      <div className="w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5" style={{ backgroundColor: color + '15' }}>
                        <Icon size={14} style={{ color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <p className={cn('text-xs font-semibold', !notif.isRead ? 'text-gray-900' : 'text-gray-700')}>
                            {notif.title}
                          </p>
                          {!notif.isRead && <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{notif.message}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{timeAgo(notif.createdAt)}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="px-4 py-2.5 border-t border-gray-100">
                <button className="text-xs text-indigo-600 font-medium hover:text-indigo-700 w-full text-center">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Settings */}
        <Link href="/settings" className="w-9 h-9 rounded-xl flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-700 transition-all border border-gray-200">
          <Settings size={16} />
        </Link>
      </div>

      {/* Click outside overlay */}
      {(showNotifs || showQuick) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowNotifs(false); setShowQuick(false); }} />
      )}
    </header>
  );
}
