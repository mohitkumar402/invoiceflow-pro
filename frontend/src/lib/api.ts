/**
 * API Service Layer — connects to NestJS backend
 * All data fetching goes through here
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

// ============ HTTP CLIENT ============

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== 'undefined'
    ? localStorage.getItem('auth_token')
    : null;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    cache: 'no-store', // Always fetch fresh — makes it DYNAMIC
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || `HTTP ${res.status}`);
  }

  return res.json();
}

const api = {
  get: <T>(url: string) => request<T>(url),
  post: <T>(url: string, body: unknown) =>
    request<T>(url, { method: 'POST', body: JSON.stringify(body) }),
  put: <T>(url: string, body: unknown) =>
    request<T>(url, { method: 'PUT', body: JSON.stringify(body) }),
  patch: <T>(url: string, body?: unknown) =>
    request<T>(url, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(url: string) => request<T>(url, { method: 'DELETE' }),
};

// ============ AUTH ============

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string; user: any }>('/auth/login', { email, password }),

  register: (data: {
    name: string; email: string; phone: string; password: string;
    businessName: string; gstin?: string; pan?: string; state: string;
  }) => api.post<{ token: string; user: any }>('/auth/register', data),

  me: () => api.get<any>('/auth/me'),
  logout: () => api.post('/auth/logout', {}),
};

// ============ DASHBOARD ============

export const dashboardApi = {
  getStats: () => api.get<any>('/invoices/stats'),
  getRevenueChart: () => api.get<any>('/reports/revenue-chart'),
};

// ============ INVOICES ============

export const invoicesApi = {
  getAll: (params?: {
    status?: string; customerId?: string; search?: string;
    startDate?: string; endDate?: string; page?: number; limit?: number;
  }) => {
    const q = new URLSearchParams(
      Object.entries(params || {})
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();
    return api.get<any>(`/invoices${q ? `?${q}` : ''}`);
  },

  getOne: (id: string) => api.get<any>(`/invoices/${id}`),

  create: (data: any) => api.post<any>('/invoices', data),

  update: (id: string, data: any) => api.put<any>(`/invoices/${id}`, data),

  send: (id: string) => api.patch<any>(`/invoices/${id}/send`),

  cancel: (id: string) => api.patch<any>(`/invoices/${id}/cancel`),

  recordPayment: (id: string, amount: number) =>
    api.patch<any>(`/invoices/${id}/payment`, { amount }),

  generateIRN: (id: string) =>
    api.post<any>(`/irp/generate-irn/${id}`, {}),

  downloadPDF: (id: string) =>
    fetch(`${BASE_URL}/invoices/${id}/pdf`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` },
    }).then(r => r.blob()),
};

// ============ CUSTOMERS ============

export const customersApi = {
  getAll: (params?: { search?: string; type?: string; page?: number; limit?: number }) => {
    const q = new URLSearchParams(
      Object.entries(params || {})
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();
    return api.get<any>(`/customers${q ? `?${q}` : ''}`);
  },

  getOne: (id: string) => api.get<any>(`/customers/${id}`),
  create: (data: any) => api.post<any>('/customers', data),
  update: (id: string, data: any) => api.put<any>(`/customers/${id}`, data),
  delete: (id: string) => api.delete<any>(`/customers/${id}`),
};

// ============ PRODUCTS ============

export const productsApi = {
  getAll: (params?: { search?: string; type?: string }) => {
    const q = new URLSearchParams(
      Object.entries(params || {})
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();
    return api.get<any>(`/products${q ? `?${q}` : ''}`);
  },
  getOne: (id: string) => api.get<any>(`/products/${id}`),
  create: (data: any) => api.post<any>('/products', data),
  update: (id: string, data: any) => api.put<any>(`/products/${id}`, data),
  delete: (id: string) => api.delete<any>(`/products/${id}`),
};

// ============ EXPENSES ============

export const expensesApi = {
  getAll: (params?: { search?: string; category?: string; startDate?: string; endDate?: string }) => {
    const q = new URLSearchParams(
      Object.entries(params || {})
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();
    return api.get<any>(`/expenses${q ? `?${q}` : ''}`);
  },
  create: (data: any) => api.post<any>('/expenses', data),
  update: (id: string, data: any) => api.put<any>(`/expenses/${id}`, data),
  delete: (id: string) => api.delete<any>(`/expenses/${id}`),
};

// ============ PAYMENTS ============

export const paymentsApi = {
  getAll: (params?: { search?: string; status?: string }) => {
    const q = new URLSearchParams(
      Object.entries(params || {})
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => [k, String(v)])
    ).toString();
    return api.get<any>(`/payments${q ? `?${q}` : ''}`);
  },
  record: (data: any) => api.post<any>('/payments', data),
};

// ============ REPORTS ============

export const reportsApi = {
  getGSTR1: (month: string, year: string) =>
    api.get<any>(`/reports/gstr1?month=${month}&year=${year}`),

  getPnL: (startDate: string, endDate: string) =>
    api.get<any>(`/reports/pnl?startDate=${startDate}&endDate=${endDate}`),

  getRevenueChart: (months?: number) =>
    api.get<any>(`/reports/revenue?months=${months || 7}`),

  exportGSTR1: (month: string, year: string, format: 'json' | 'excel') =>
    fetch(`${BASE_URL}/reports/gstr1/export?month=${month}&year=${year}&format=${format}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` },
    }).then(r => r.blob()),
};

// ============ NOTIFICATIONS ============

export const notificationsApi = {
  getAll: () => api.get<any>('/notifications'),
  markRead: (id: string) => api.patch<any>(`/notifications/${id}/read`),
  markAllRead: () => api.patch<any>('/notifications/read-all'),
};

export default api;
