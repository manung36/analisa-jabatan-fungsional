"use client";

import { BarChart3, FileText, ArrowUpRight, ArrowDownRight, Users, GraduationCap } from "lucide-react";
import { useEmployee } from "@/context/EmployeeContext";

export default function ReportPage() {
  const { employees } = useEmployee();

  // Mock data for letter stats (still static as we don't have letter context yet)
  const stats = [
    {
      name: "Total Surat Keluar",
      value: "1,234",
      change: "+12.3%",
      trend: "up",
      period: "Bulan ini",
    },
    {
      name: "Rata-rata per Hari",
      value: "42",
      change: "+4.5%",
      trend: "up",
      period: "Bulan ini",
    },
    {
      name: "Pending Approval",
      value: "0",
      change: "0%",
      trend: "neutral",
      period: "Saat ini",
    },
  ];

  // Calculate Pangkat & Golongan distribution from employees context
  const pangkatCounts = employees.reduce((acc, emp) => {
    const gol = emp.pangkatGolongan || "Belum Ada";
    acc[gol] = (acc[gol] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalEmployees = employees.length;

  const pangkatDistribution = Object.entries(pangkatCounts)
    .map(([golongan, count]) => ({
      golongan,
      count,
      percentage: totalEmployees > 0 ? (count / totalEmployees) * 100 : 0,
    }))
    .sort((a, b) => b.count - a.count); // Sort by count descending

  // Calculate Jabatan Fungsional distribution from employees context
  const jabatanCounts = employees.reduce((acc, emp) => {
    // Normalize string to match keys if needed, but for now exact match
    const jab = emp.jabatanFungsional || "Lainnya";
    if (["Asisten Ahli", "Lektor", "Lektor Kepala", "Profesor"].includes(jab)) {
      acc[jab] = (acc[jab] || 0) + 1;
    } else {
      // Optional: count others or ignore
    }
    return acc;
  }, {
    "Asisten Ahli": 0,
    "Lektor": 0,
    "Lektor Kepala": 0,
    "Profesor": 0,
  } as Record<string, number>);

  const jabatanDistribution = [
    { jabatan: "Asisten Ahli", count: jabatanCounts["Asisten Ahli"], color: "bg-blue-500" },
    { jabatan: "Lektor", count: jabatanCounts["Lektor"], color: "bg-green-500" },
    { jabatan: "Lektor Kepala", count: jabatanCounts["Lektor Kepala"], color: "bg-yellow-500" },
    { jabatan: "Profesor", count: jabatanCounts["Profesor"], color: "bg-purple-500" },
  ];

  const recentLetters = [
    {
      id: 1,
      nomor: "001/SRT/2023",
      kepada: "Dinas Pendidikan",
      perihal: "Undangan Rapat Koordinasi",
      tanggal: "2023-10-01",
      status: "Terkirim",
    },
    {
      id: 2,
      nomor: "002/SRT/2023",
      kepada: "PT. Maju Mundur",
      perihal: "Penawaran Kerjasama",
      tanggal: "2023-10-02",
      status: "Terkirim",
    },
    {
      id: 3,
      nomor: "003/SRT/2023",
      kepada: "Bapak Walikota",
      perihal: "Laporan Bulanan",
      tanggal: "2023-10-03",
      status: "Draft",
    },
    {
      id: 4,
      nomor: "004/SRT/2023",
      kepada: "Dinas Kesehatan",
      perihal: "Permohonan Data",
      tanggal: "2023-10-04",
      status: "Terkirim",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Laporan Persuratan & SDM</h1>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">{stat.name}</p>
              <BarChart3 className="h-4 w-4 text-gray-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <span
                className={`flex items-center text-sm font-medium ${
                  stat.trend === "up"
                    ? "text-green-600"
                    : stat.trend === "down"
                    ? "text-red-600"
                    : "text-gray-600"
                }`}
              >
                {stat.trend === "up" ? (
                  <ArrowUpRight className="mr-1 h-3 w-3" />
                ) : stat.trend === "down" ? (
                  <ArrowDownRight className="mr-1 h-3 w-3" />
                ) : null}
                {stat.change}
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">{stat.period}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Distribusi Pangkat/Golongan */}
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-500" />
              Distribusi Pangkat / Golongan
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {pangkatDistribution.map((item) => (
                <div key={item.golongan}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Golongan {item.golongan}</span>
                    <span className="text-sm text-gray-500">{item.count} Orang</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Distribusi Jabatan Fungsional */}
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-purple-500" />
              Jabatan Fungsional Dosen
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-2 gap-4">
              {jabatanDistribution.map((item) => (
                <div key={item.jabatan} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
                  <div className={`inline-flex rounded-full p-2 ${item.color} bg-opacity-10 mb-3`}>
                    <GraduationCap className={`h-5 w-5 ${item.color.replace("bg-", "text-")}`} />
                  </div>
                  <p className="text-sm font-medium text-gray-500">{item.jabatan}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{item.count}</p>
                  <p className="text-xs text-gray-400 mt-1">Dosen</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500 text-center">
                    Total Dosen: <span className="font-bold text-gray-900">{jabatanDistribution.reduce((acc, curr) => acc + curr.count, 0)}</span>
                </p>
            </div>
          </div>
        </div>
      </div>

      {/* Riwayat Surat */}
      <div className="rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="font-semibold text-gray-900">Riwayat Surat Terakhir</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">Nomor Surat</th>
                <th className="px-6 py-3">Kepada</th>
                <th className="px-6 py-3">Perihal</th>
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentLetters.map((letter) => (
                <tr key={letter.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-blue-500" />
                        {letter.nomor}
                    </div>
                  </td>
                  <td className="px-6 py-4">{letter.kepada}</td>
                  <td className="px-6 py-4">{letter.perihal}</td>
                  <td className="px-6 py-4">{letter.tanggal}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        letter.status === "Terkirim"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {letter.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
