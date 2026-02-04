import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { EmployeeProvider } from "@/context/EmployeeContext";
import { AuthProvider } from "@/context/AuthContext";
import ClientLayout from "@/components/ClientLayout";
import { getSession } from "@/lib/auth";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Analisa Jabatan Fungsional Dosen",
  description: "Aplikasi Analisa Jabatan Fungsional Dosen",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  const user = session?.user || null;

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex h-screen overflow-hidden bg-gray-100`}
      >
        <AuthProvider initialUser={user}>
          <EmployeeProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
          </EmployeeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
