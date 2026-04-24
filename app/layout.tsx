import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CronPing — Dead-Simple Cron Job Monitoring",
  description: "Know when your cron jobs stop running. Get alerted the moment a scheduled task misses its window. Start free, upgrade for $5/mo.",
  keywords: "cron job monitoring, scheduled task monitoring, devops, uptime monitoring",
  openGraph: {
    title: "CronPing — Dead-Simple Cron Job Monitoring",
    description: "Know when your cron jobs stop running. $5/mo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-900 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
