"use client";

import { useAuth } from "@/context/AuthContext";
import Sidebar from "@/components/Sidebar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();

  // Route protection is now handled by middleware.ts
  // This component handles UI layout logic only.

  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <main className="flex-1 overflow-y-auto">{children}</main>;
  }

  // Optional: Wait for client-side auth state to sync if needed for UI (like showing username)
  // But for protection, middleware handles it.
  // We can show a spinner if we really want to wait for "user" object to be populated from localStorage
  if (isLoading && !isAuthenticated) {
     return (
       <div className="flex h-screen items-center justify-center bg-gray-50">
         <div className="flex flex-col items-center space-y-4">
           <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
           <p className="text-gray-500">Memuat...</p>
         </div>
       </div>
     );
  }

  return (
    <>
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">{children}</main>
    </>
  );
}
