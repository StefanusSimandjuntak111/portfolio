import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stefanus Simandjuntak — Portfolio",
  description:
    "Perancang & developer. Membangun produk digital yang utuh, dari ide hingga shipping.",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#0b1020",
  openGraph: {
    title: "Stefanus Simandjuntak — Portfolio",
    description:
      "Perancang & developer. Membangun produk digital yang utuh, dari ide hingga shipping.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
