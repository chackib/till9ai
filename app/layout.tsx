import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Till 9 AI | أتمتة وذكاء اصطناعي لعملك",
  description: "حلول AI وn8n، روبوتات محادثة، وأتمتة خدمة العملاء للشركات الطموحة.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
