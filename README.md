# InvoiceFlow Pro — GST Billing & Invoice SaaS

> Complete, production-ready GST billing software for Indian businesses.
> e-Invoice (IRP), recurring billing, expense tracking, Razorpay payments — all in one.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Features](#features)
4. [Project Structure](#project-structure)
5. [Quick Start](#quick-start)
6. [Environment Variables](#environment-variables)
7. [Frontend Guide](#frontend-guide)
8. [Backend API Reference](#backend-api-reference)
9. [GST & e-Invoice IRP](#gst--e-invoice-irp)
10. [Authentication & Security](#authentication--security)
11. [Database Schema](#database-schema)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)

---

## Overview

InvoiceFlow Pro is a multi-tenant SaaS billing platform built specifically for Indian small and medium businesses (SMBs). It handles the complete billing lifecycle:

```
Customer → Invoice → e-Invoice (IRN) → PDF → Email → Payment → Reconciliation
```

**Demo Access**
- URL: `http://localhost:3000`
- Email: `demo@invoiceflow.in`
- Password: `Demo@1234`

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend | Next.js App Router | 16.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | v4 |
| Charts | Recharts | 2.x |
| Animations | Framer Motion | 11.x |
| Backend | NestJS | 10.x |
| ORM | TypeORM | 0.3.x |
| Database | PostgreSQL | 16 |
| Cache / Queue | Redis + BullMQ | 7 / 5.x |
| Payments | Razorpay | Latest |
| PDF | Puppeteer (headless Chrome) | 22.x |
| e-Invoice | GSTN IRP API | v1.03 |
| Auth | JWT + Refresh Tokens | — |
| DevOps | Docker + Docker Compose | — |

---

## Features

### Invoice Management
- Create Tax Invoice, Proforma Invoice, Credit Note, Debit Note
- Intra-state: CGST + SGST | Inter-state: IGST
- GST rates: 0%, 5%, 12%, 18%, 28% + Cess
- HSN / SAC code support
- Round-off toggle
- Discount per line item (flat or percentage)
- PDF generation with company letterhead
- Invoice preview before sending

### GST e-Invoice (IRP)
- Auto-generate IRN via GSTN IRP API
- Sandbox + Production modes
- IRN cancellation support
- Signed QR Code embedded in PDF
- GSTR-1 auto-mapping (B2B / B2CS / CDNR)
- ACK number and date tracking

### Customer Management
- B2B (with GSTIN) and B2C customers
- Credit limit and outstanding balance tracking
- Customer-wise revenue analytics
- Payment history per customer
- Tags and notes

### Product & Service Catalog
- HSN codes (Goods) and SAC codes (Services)
- GST rate per product
- Stock quantity tracking
- Unit of measurement (pcs, kg, hrs, etc.)
- Selling price and cost price

### Expense Tracking
- Categories: Travel, Office, Software, Marketing, etc.
- GST input credit tracking on expenses
- Recurring vs one-time expenses
- Monthly trend charts
- Receipt attachment support

### Payment Management
- Record full or partial payments
- Payment methods: UPI, Bank Transfer, Credit Card, Cash, Cheque, Netbanking
- Auto-send payment receipt
- Pending collection dashboard
- Transaction history

### Reports & Analytics
- Overview: Revenue, Expenses, Profit trend charts
- GSTR-1: B2B, B2CS tables with filing status
- P&L Statement: Month-wise profit and loss
- TDS Report: Tax deducted at source summary
- Export to Excel / JSON

### Recurring Billing
- Subscription plans (monthly / yearly)
- Razorpay Subscriptions API
- Auto-billing with webhooks
- Retry on failure (dunning logic)

### Payment Reminders
- Automated via BullMQ job queue
- Email reminders via SMTP
- SMS reminders via Twilio
- Schedule: 3 days before, on due date, 1 day after, escalation at 7 days

### Settings
- Business profile (logo, address, bank details)
- GST and compliance (GSTIN, state, IRP credentials)
- Invoice settings (prefix, numbering, terms)
- Payment gateway configuration
- Notification preferences
- Security (password change, 2FA)
- Integrations (Tally, Zoho, Excel export)

---

## Project Structure

```
Invoice and billing software/
|
+-- frontend/                        # Next.js 16 App
|   +-- src/
|   |   +-- app/
|   |   |   +-- layout.tsx           # Root layout (metadata, fonts)
|   |   |   +-- page.tsx             # Redirects to /dashboard
|   |   |   +-- icon.svg             # Custom favicon
|   |   |   +-- globals.css          # Global styles + Tailwind
|   |   |   |
|   |   |   +-- (auth)/              # Public routes (no sidebar)
|   |   |   |   +-- login/page.tsx   # Login with demo mode
|   |   |   |   +-- register/page.tsx # 3-step registration wizard
|   |   |   |
|   |   |   +-- (dashboard)/         # Protected routes
|   |   |       +-- layout.tsx       # Sidebar + TopBar + auth check
|   |   |       +-- dashboard/page.tsx
|   |   |       +-- invoices/
|   |   |       |   +-- page.tsx     # Invoice list with filters
|   |   |       |   +-- new/page.tsx # Invoice builder
|   |   |       |   +-- [id]/page.tsx # Invoice detail / print view
|   |   |       +-- customers/page.tsx
|   |   |       +-- products/page.tsx
|   |   |       +-- expenses/page.tsx
|   |   |       +-- payments/page.tsx
|   |   |       +-- reports/page.tsx
|   |   |       +-- settings/page.tsx
|   |   |
|   |   +-- components/
|   |   |   +-- layout/
|   |   |       +-- Sidebar.tsx      # Collapsible nav with logout
|   |   |       +-- TopBar.tsx       # Breadcrumbs, search, notifications
|   |   |
|   |   +-- hooks/
|   |   |   +-- useApi.ts            # useApi + useMutation hooks
|   |   |
|   |   +-- lib/
|   |   |   +-- api.ts               # All API service functions
|   |   |   +-- types.ts             # TypeScript interfaces and types
|   |   |   +-- mock-data.ts         # Demo data (used as fallback)
|   |   |   +-- utils.ts             # GST calc, formatting, validation
|   |   |
|   |   +-- middleware.ts            # Route protection (auth cookie check)
|   |
|   +-- .env.local                   # Frontend env vars
|   +-- next.config.ts               # API proxy rewrite rules
|   +-- tailwind.config.ts           # Custom theme tokens
|   +-- package.json
|
+-- backend/                         # NestJS API
|   +-- src/
|   |   +-- app.module.ts            # Root module
|   |   +-- main.ts                  # Bootstrap (port 3001, CORS, Swagger)
|   |   |
|   |   +-- modules/
|   |       +-- auth/                # JWT login, register, refresh
|   |       +-- invoices/            # Invoice CRUD + GST calc + PDF
|   |       |   +-- invoice.entity.ts
|   |       |   +-- invoices.service.ts
|   |       |   +-- invoices.controller.ts
|   |       |   +-- dto/
|   |       +-- customers/           # Customer CRUD
|   |       +-- products/            # Product/service catalog
|   |       +-- expenses/            # Expense tracking
|   |       +-- payments/            # Payment recording
|   |       +-- reports/             # GSTR-1, P&L, TDS
|   |       +-- irp/                 # GSTN IRP e-Invoice adapter
|   |           +-- irp.service.ts   # IRN generation logic
|   |           +-- irp.controller.ts
|   |
|   +-- .env.example                 # Template for backend env vars
|   +-- package.json
|
+-- docker-compose.yml               # PostgreSQL + Redis + Backend + Frontend
+-- README.md                        # This file
```

---

## Quick Start

### Prerequisites
- Node.js 20+
- Docker Desktop (for database and Redis)
- Git

### Step 1 — Clone and Start Databases

```bash
git clone <your-repo-url>
cd "Invoice and billing software"

# Start PostgreSQL and Redis in Docker
docker-compose up postgres redis -d
```

### Step 2 — Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your credentials

npm install
npm run start:dev
```

- Backend API: `http://localhost:3001/api/v1`
- Swagger Docs: `http://localhost:3001/api/docs`

### Step 3 — Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

- App: `http://localhost:3000`

### Demo Login

```
Email:    demo@invoiceflow.in
Password: Demo@1234
```

> The frontend works in demo mode even without the backend running.
> It uses built-in mock data as fallback automatically.

---

## Environment Variables

### Frontend — `frontend/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_APP_NAME=InvoiceFlow Pro
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
```

### Backend — `backend/.env`

```env
# DATABASE
DB_HOST=localhost
DB_PORT=5432
DB_NAME=invoiceflow
DB_USER=postgres
DB_PASSWORD=your_password

# REDIS
REDIS_HOST=localhost
REDIS_PORT=6379

# AUTH
JWT_SECRET=change_this_in_production_minimum_32_characters
JWT_REFRESH_SECRET=another_long_random_secret_here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# IRP / e-INVOICE
IRP_MODE=sandbox
BUSINESS_GSTIN=27AABCT1234Z1Z5
BUSINESS_NAME=Your Business Name
IRP_USERNAME=your_irp_username
IRP_PASSWORD=your_irp_password

# RAZORPAY
RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# EMAIL (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=InvoiceFlow Pro <noreply@yourdomain.com>

# SMS (TWILIO)
TWILIO_SID=your_twilio_sid
TWILIO_TOKEN=your_twilio_token
TWILIO_FROM=+1234567890

# AWS S3 (PDF Storage)
AWS_ACCESS_KEY=your_key
AWS_SECRET_KEY=your_secret
AWS_BUCKET=invoiceflow-pdfs
AWS_REGION=ap-south-1

# APP
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## Frontend Guide

### Authentication Flow

```
User visits /dashboard
      |
      v
middleware.ts checks auth_token cookie
      |
      +-- No cookie --> redirect to /login
      |
      +-- Cookie found --> allow request
              |
              v
      Dashboard layout checks localStorage (client-side guard)
              |
              v
      Sidebar logout button --> clears token + cookie --> /login
```

### API Data Fetching

The app uses a dual-mode data strategy. It tries the real backend first and falls back to mock data if the backend is not running:

```typescript
// src/hooks/useApi.ts
const { data: stats } = useApi(
  () => dashboardApi.getStats(),   // tries real API
  mockDashboardStats               // fallback if backend is down
);
```

### GST Calculation Utilities

```typescript
import { calculateInvoiceTotals, calculateItemAmounts } from '@/lib/utils';

// Per line item
const { taxableAmount, cgst, sgst, igst, totalAmount } = calculateItemAmounts(
  item,
  'CGST_SGST'   // or 'IGST' for inter-state
);

// Full invoice totals
const totals = calculateInvoiceTotals(items, 'CGST_SGST', true);
// Returns: subTotal, totalDiscount, totalCGST, totalSGST, totalIGST, totalTax, totalAmount
```

### Validation Utilities

```typescript
import { validateGSTIN, validatePAN, validateEmail, validatePhone } from '@/lib/utils';

validateGSTIN('27AABCT1234Z1Z5')  // returns true/false
validatePAN('AABCT1234Z')          // returns true/false
validatePhone('9876543210')        // returns true/false
```

### Adding a New Page

1. Create `src/app/(dashboard)/your-page/page.tsx`
2. Add `'use client';` at the top
3. Add route to Sidebar navItems in `src/components/layout/Sidebar.tsx`
4. Add API function in `src/lib/api.ts`
5. Add mock data in `src/lib/mock-data.ts` (for demo mode)

---

## Backend API Reference

Base URL: `http://localhost:3001/api/v1`

All protected endpoints require:
```
Authorization: Bearer <jwt_token>
```

Interactive API docs (Swagger UI): `http://localhost:3001/api/docs`

### Auth Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login, returns JWT token |
| POST | `/auth/register` | Register new business account |
| GET | `/auth/me` | Get current user profile |
| POST | `/auth/logout` | Invalidate refresh token |

**Login Request:**
```json
{
  "email": "demo@invoiceflow.in",
  "password": "Demo@1234"
}
```
**Login Response:**
```json
{
  "token": "eyJhbGci...",
  "user": {
    "id": "uuid",
    "name": "Mohit Sharma",
    "email": "demo@invoiceflow.in",
    "role": "admin"
  }
}
```

### Invoice Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/invoices` | List with filters and pagination |
| GET | `/invoices/stats` | Dashboard statistics |
| GET | `/invoices/:id` | Get single invoice |
| POST | `/invoices` | Create invoice |
| PUT | `/invoices/:id` | Update invoice |
| PATCH | `/invoices/:id/send` | Send invoice to customer |
| PATCH | `/invoices/:id/cancel` | Cancel invoice |
| PATCH | `/invoices/:id/payment` | Record payment |

**Query Parameters for GET /invoices:**
```
?status=PAID
&customerId=uuid
&search=INV-001
&startDate=2025-01-01
&endDate=2025-12-31
&page=1
&limit=20
```

**Create Invoice Body:**
```json
{
  "customerId": "customer-uuid",
  "type": "TAX_INVOICE",
  "gstType": "CGST_SGST",
  "invoiceDate": "2025-01-15",
  "dueDate": "2025-02-15",
  "items": [
    {
      "productId": "product-uuid",
      "description": "Web Development Services",
      "quantity": 10,
      "price": 5000,
      "hsnSacCode": "998314",
      "gstRate": 18,
      "discountType": "PERCENT",
      "discount": 5
    }
  ],
  "notes": "Payment due in 30 days",
  "termsAndConditions": "Standard terms apply"
}
```

### Customer Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers` | List customers |
| GET | `/customers/:id` | Get customer |
| POST | `/customers` | Create customer |
| PUT | `/customers/:id` | Update customer |
| DELETE | `/customers/:id` | Delete customer |

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List products |
| GET | `/products/:id` | Get product |
| POST | `/products` | Create product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

### Expense Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/expenses` | List expenses |
| POST | `/expenses` | Add expense |
| PUT | `/expenses/:id` | Update expense |
| DELETE | `/expenses/:id` | Delete expense |

### Payment Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/payments` | List payments |
| POST | `/payments` | Record payment |

### Report Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reports/gstr1?month=1&year=2025` | GSTR-1 report data |
| GET | `/reports/pnl?startDate=&endDate=` | Profit and Loss |
| GET | `/reports/revenue?months=7` | Revenue chart data |
| GET | `/reports/gstr1/export?format=excel` | Export GSTR-1 file |

### IRP / e-Invoice Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/irp/generate-irn/:invoiceId` | Generate IRN for an invoice |
| POST | `/irp/cancel-irn/:invoiceId` | Cancel existing IRN |

---

## GST & e-Invoice IRP

### How IRN Generation Works

```
1. Invoice created (status: DRAFT)
         |
         v
2. Click "Generate IRN" --> POST /irp/generate-irn/:id
         |
         v
3. Backend builds IRP JSON payload (GSTN schema v1.1)
         |
         v
4. POST to IRP API (sandbox: einv-apisandbox.nic.in)
         |
         v
5. IRP returns: IRN + AckNo + AckDate + SignedQRCode
         |
         v
6. IRN saved to invoice record in database
         |
         v
7. PDF generated with QR code embedded
```

### IRP JSON Payload Structure

```json
{
  "Version": "1.1",
  "TranDtls": {
    "TaxSch": "GST",
    "SupTyp": "B2B",
    "RegRev": "N"
  },
  "DocDtls": {
    "Typ": "INV",
    "No": "INV-202501-0001",
    "Dt": "15/01/2025"
  },
  "SellerDtls": {
    "Gstin": "27AABCT1234Z1Z5",
    "LglNm": "Your Business Name",
    "Addr1": "402, Tech Park",
    "Loc": "Mumbai",
    "Pin": 400001,
    "Stcd": "27"
  },
  "BuyerDtls": {
    "Gstin": "29AABCT5678Z1Z3",
    "LglNm": "Buyer Business Name",
    "Pos": "29",
    "Addr1": "100, MG Road",
    "Loc": "Bengaluru"
  },
  "ItemList": [
    {
      "SlNo": "1",
      "PrdDesc": "Web Development",
      "IsServc": "Y",
      "HsnCd": "998314",
      "Qty": 10,
      "UnitPrice": 5000,
      "TotAmt": 50000,
      "GstRt": 18,
      "IgstAmt": 9000,
      "TotItemVal": 59000
    }
  ],
  "ValDtls": {
    "AssVal": 50000,
    "IgstVal": 9000,
    "TotInvVal": 59000
  }
}
```

### IRP Setup Steps

1. Register at sandbox: `https://einv-apisandbox.nic.in`
2. Get credentials (username, password, GSTIN)
3. Set environment variables in `backend/.env`:
   ```
   IRP_MODE=sandbox
   BUSINESS_GSTIN=27AABCT1234Z1Z5
   IRP_USERNAME=your_username
   IRP_PASSWORD=your_password
   ```
4. Test IRN generation with sandbox
5. Switch to `IRP_MODE=production` when ready

### GST Rates Reference

| Rate | Common Use Cases |
|------|-----------------|
| 0% | Essentials (rice, milk, books) |
| 5% | Basic goods, some food items |
| 12% | Processed food, computers |
| 18% | IT services, consulting, most services |
| 28% | Luxury goods, automobiles |

### CGST vs IGST Logic

```
Seller state == Buyer state   -->  CGST (half rate) + SGST (half rate)
Seller state != Buyer state   -->  IGST (full rate)
Export                        -->  IGST with 0% (EXPWP / EXPWOP)
```

---

## Authentication & Security

### JWT Token Flow

```
Login
  --> Access Token (15 min expiry)
  --> Refresh Token (7 days expiry, stored in httpOnly cookie)

Authenticated Request
  --> Authorization: Bearer <access_token>

Token Expired
  --> POST /auth/refresh with refresh token cookie
  --> New access token issued (rotation)
```

### Route Protection Layers

| Layer | Location | Method |
|-------|----------|--------|
| Edge Middleware | `src/middleware.ts` | Checks auth_token cookie on every request server-side |
| Layout Guard | `(dashboard)/layout.tsx` | Checks localStorage on client mount |
| API Guard | NestJS JwtAuthGuard | Verifies Bearer token on every backend API call |

### Security Features

- JWT with short expiry (15 min) plus refresh token rotation
- Passwords hashed with bcrypt (cost factor: 12)
- CORS restricted to frontend URL only
- Rate limiting on auth endpoints (5 attempts per 15 min)
- Input validation with class-validator on all DTOs
- SQL injection prevention via TypeORM parameterized queries
- XSS prevention via React's default output escaping
- PCI DSS scope minimized (Razorpay tokenization, no card data stored locally)
- HTTPS enforced in production via Nginx reverse proxy

---

## Database Schema

### Core Tables Overview

```
businesses
  id, name, gstin, pan, email, phone, address (jsonb),
  bank_details (jsonb), settings (jsonb), created_at, updated_at

users
  id, business_id (FK), name, email, password_hash,
  role (admin/staff/viewer), is_active, last_login

customers
  id, business_id (FK), name, email, phone, gstin, pan,
  type (B2B/B2C), address (jsonb), credit_limit,
  outstanding_balance, total_revenue, invoice_count,
  payment_terms, tags (array), is_active

products
  id, business_id (FK), name, description, type (PRODUCT/SERVICE),
  hsn_sac_code, unit, gst_rate, cess_rate, selling_price,
  cost_price, stock_qty, is_active

invoices
  id, business_id (FK), customer_id (FK), invoice_number,
  type (TAX_INVOICE/PROFORMA/CREDIT_NOTE/DEBIT_NOTE),
  status (DRAFT/SENT/PAID/OVERDUE/CANCELLED/PARTIALLY_PAID),
  gst_type (CGST_SGST/IGST),
  invoice_date, due_date,
  subtotal, total_discount, total_taxable_amount,
  total_cgst, total_sgst, total_igst, total_cess,
  total_amount, amount_paid, balance_due,
  irn, ack_no, ack_date, qr_code, signed_invoice,
  pdf_url, notes, terms_and_conditions

invoice_items
  id, invoice_id (FK), product_id (FK),
  description, hsn_sac_code, quantity, unit, price,
  discount_type, discount, taxable_amount,
  gst_rate, cgst, sgst, igst, cess, total_amount

payments
  id, business_id (FK), invoice_id (FK), customer_id (FK),
  amount, method, reference_number, recorded_at, notes

expenses
  id, business_id (FK), category, description, amount,
  gst_amount, date, vendor_name, receipt_url,
  is_recurring, recurrence_period, input_credit_eligible

notifications
  id, business_id (FK), user_id (FK), type, title,
  message, is_read, link, created_at
```

---

## Deployment

### Local Development

```bash
# Start all services with Docker
docker-compose up -d

# OR start services individually:
docker-compose up postgres redis -d    # databases only
cd backend && npm run start:dev         # backend on port 3001
cd frontend && npm run dev              # frontend on port 3000
```

### Production with Docker Compose

```bash
# Build and start all 4 services
docker-compose up --build -d

# Ports:
#   postgres  --> 5432
#   redis     --> 6379
#   backend   --> 3001
#   frontend  --> 3000

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Stop everything
docker-compose down

# Stop and remove volumes (WARNING: deletes database)
docker-compose down -v
```

### Cloud Deployment Options

| Option | Frontend | Backend | Database |
|--------|----------|---------|----------|
| Recommended | Vercel | Railway | Railway PostgreSQL |
| Budget | Netlify | Render | Render PostgreSQL |
| Full Control | VPS (DigitalOcean / Hetzner) | Docker | Docker |

**Vercel + Railway Setup:**
```bash
# Deploy frontend to Vercel
cd frontend
npx vercel --prod
# Set NEXT_PUBLIC_API_URL to your Railway backend URL

# Deploy backend to Railway:
# 1. Push code to GitHub
# 2. Connect Railway to your repo
# 3. Set all env vars in Railway dashboard
# 4. Railway auto-deploys on git push
```

### Production Checklist

```
[ ] NODE_ENV=production
[ ] JWT_SECRET changed to strong random string (32+ chars)
[ ] IRP_MODE=production with real IRP credentials
[ ] Razorpay production keys configured
[ ] SMTP configured (Gmail App Password / SendGrid / AWS SES)
[ ] HTTPS / SSL configured (Nginx reverse proxy or Cloudflare)
[ ] PostgreSQL daily backups enabled
[ ] CORS_ORIGIN set to actual production domain
[ ] Redis persistence enabled (appendonly yes)
[ ] Error monitoring configured (Sentry recommended)
```

---

## Troubleshooting

### Module not found errors on frontend startup

```bash
cd frontend
rm -rf node_modules .next
npm install
npm run dev
```

### Database connection failed

```bash
# Check if PostgreSQL container is running
docker ps

# Restart the database
docker-compose restart postgres

# View database logs
docker-compose logs postgres

# Test connection manually
docker exec -it invoiceflow-postgres psql -U postgres -d invoiceflow
```

### "Invalid revalidate value" error in browser

This error occurs if `export const revalidate` is placed inside a `'use client'` component file. These Next.js cache directives only work in Server Components. Make sure no `'use client'` file exports `revalidate` or `dynamic`.

### IRP / IRN generation failing

1. Confirm `IRP_MODE=sandbox` in `backend/.env`
2. Verify IRP credentials are correct (username, password)
3. Ensure GSTIN format is valid: `22AAAAA0000A1Z5` (15 characters)
4. View backend logs: `docker-compose logs -f backend`
5. In development, the IRP service automatically returns a mock IRN if credentials are missing

### Login redirects back to /login in a loop

1. Open browser DevTools (F12)
2. Go to Application tab > Cookies
3. Check if `auth_token` cookie is present
4. If missing, clear all storage: Application > Local Storage > Clear
5. Try logging in again with demo credentials

### Logout button not visible

The logout button (arrow-out icon) is located at the **bottom of the sidebar**, next to your name and avatar. In collapsed sidebar mode it appears below the avatar.

### Backend starts but API returns 401 Unauthorized

The JWT token may have expired (default: 15 minutes). The frontend's `api.ts` reads the token from `localStorage`. If you cleared browser storage manually, log out and log in again to get a fresh token.

---

## License

MIT License. Free to use, modify, and sell commercially.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## Support

- GitHub Issues: Report bugs and request features
- Swagger API Docs: `http://localhost:3001/api/docs` (when backend is running)
- Demo mode works fully offline without any backend setup
