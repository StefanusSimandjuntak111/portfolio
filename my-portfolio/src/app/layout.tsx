import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
