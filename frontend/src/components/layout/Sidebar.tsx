'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, FileText, Users, Package, Receipt,
  CreditCard, BarChart3, Settings, ChevronLeft, ChevronRight,
  Zap, FileCheck, Bell, LogOut, HelpCircle, Building2
} from 'lucide-react';
import { cn, initials, getAvatarColor } from '@/lib/utils';

const navItems = [
  {
    section: 'MAIN',
    items: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { href: '/invoices', icon: FileText, label: 'Invoices', badge: '3' },
      { href: '/customers', icon: Users, label: 'Customers' },
      { href: '/products', icon: Package, label: 'Products' },
    ],
  },
  {
    section: 'FINANCE',
    items: [
      { href: '/expenses', icon: Receipt, label: 'Expenses' },
      { href: '/payments', icon: CreditCard, label: 'Payments' },
      { href: '/reports', icon: BarChart3, label: 'Reports' },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { href: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const businessName = 'InvoiceFlow Pro';
  const userName = 'Mohit Sharma';
  const userRole = 'Administrator';

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    document.cookie = 'auth_token=; path=/; max-age=0; SameSite=Lax';
    router.push('/login');
  };

  return (
    <aside
      style={{ background: 'var(--sidebar-bg)' }}
      className={cn(
        'h-screen flex flex-col transition-all duration-300 ease-in-out shadow-sidebar fixed left-0 top-0 z-40',
        collapsed ? 'w-[70px]' : 'w-[250px]'
      )}
    >
      {/* Logo / Brand */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-glow"
              style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
            >
              <Zap size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-white font-bold text-sm leading-tight truncate">InvoiceFlow</p>
              <p className="text-indigo-300 text-xs font-medium">Pro Edition</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto shadow-glow"
            style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
          >
            <Zap size={18} className="text-white" />
          </div>
        )}
        {!collapsed && (
          <button
            onClick={onToggle}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-indigo-300 hover:text-white hover:bg-white/10 transition-all"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* Business switcher */}
      {!collapsed && (
        <div className="mx-3 mt-3 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition-all">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
            <Building2 size={14} className="text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-white text-xs font-semibold truncate">{businessName}</p>
            <p className="text-indigo-300 text-[10px]">GSTIN: 27AABCT1234Z</p>
          </div>
          <ChevronRight size={12} className="text-indigo-400 flex-shrink-0" />
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-hide space-y-5">
        {navItems.map((section) => (
          <div key={section.section}>
            {!collapsed && (
              <p className="text-indigo-400/60 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">
                {section.section}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'nav-item',
                      isActive && 'active',
                      collapsed && 'justify-center px-0'
                    )}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon
                      size={18}
                      className={cn(
                        'flex-shrink-0 transition-colors',
                        isActive ? 'text-white' : 'text-indigo-300'
                      )}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="bg-danger-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.badge && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Quick Actions */}
      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-xl bg-gradient-primary shadow-glow">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck size={14} className="text-indigo-200" />
            <p className="text-white text-xs font-semibold">e-Invoice Ready</p>
          </div>
          <p className="text-indigo-200 text-[10px] leading-relaxed">IRP integrated & configured for GST compliance</p>
        </div>
      )}

      {/* Collapse toggle when collapsed */}
      {collapsed && (
        <button
          onClick={onToggle}
          className="mx-auto mb-3 w-9 h-9 rounded-xl flex items-center justify-center text-indigo-300 hover:text-white hover:bg-white/10 transition-all"
        >
          <ChevronRight size={16} />
        </button>
      )}

      {/* User Profile */}
      <div className={cn(
        'border-t border-white/10 p-3 flex items-center gap-3',
        collapsed && 'flex-col gap-2'
      )}>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0 cursor-pointer"
          style={{ backgroundColor: getAvatarColor(userName) }}
        >
          {initials(userName)}
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-semibold truncate">{userName}</p>
            <p className="text-indigo-300 text-[10px]">{userRole}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="text-indigo-400 hover:text-red-400 transition-colors flex-shrink-0"
          title="Logout"
        >
          <LogOut size={15} />
        </button>
      </div>
    </aside>
  );
}
