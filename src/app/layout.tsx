import "./globals.css";

export const metadata = {
  title: "OlonePOS UZ — Bulutli Kassa",
  description: "O'zbekiston uchun zamonaviy AI va bulutli kassa tizimi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="bg-slate-950 text-white antialiased">{children}</body>
    </html>
  );
}

