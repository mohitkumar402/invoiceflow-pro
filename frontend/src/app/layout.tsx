import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvoiceFlow Pro — GST Billing & Invoice Software",
  description: "Professional GST invoice generation, recurring billing, expense tracking, and payment management for Indian businesses.",
  keywords: "GST invoice, billing software, e-invoice, IRP, recurring billing, India",
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
