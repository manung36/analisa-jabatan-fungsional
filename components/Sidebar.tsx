"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Users, FileText, BarChart3, Mail, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navigation = [
  { name: "Master Data", href: "/master-data", icon: Users },
  { name: "Pembuatan Persuratan", href: "/create-letter", icon: Mail },
  { name: "Report", href: "/report", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <div className="flex h-screen w-64 flex-col bg-gray-900 text-white">
      <div className="flex h-auto py-4 items-center justify-center border-b border-gray-800">
        <div className="flex flex-col items-center gap-2 font-bold px-4 text-center">
          <FileText className="h-8 w-8 text-blue-400" />
          <span className="text-sm leading-tight">Analisa Jabatan Fungsional Dosen</span>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-medium">Admin</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-md bg-gray-800 px-3 py-2 text-sm text-gray-300 hover:bg-red-900 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
