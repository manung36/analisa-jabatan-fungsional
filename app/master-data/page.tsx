"use client";

import { useState, useRef } from "react";
import { Employee } from "@/types/employee";
import { parseNIP } from "@/lib/utils";
import { Plus, Trash2, Upload } from "lucide-react";
import { useEmployee } from "@/context/EmployeeContext";
import * as XLSX from "xlsx";

export default function MasterDataPage() {
  const { employees, addEmployee, removeEmployee } = useEmployee();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    nama: "",
    gelarDepan: "",
    gelarBelakang: "",
    nip: "",
    tempatLahir: "",
    tmtCpns: "",
    pangkatGolongan: "",
    jabatanFungsional: "",
    tmtPangkatGolongan: "",
    tmtJabatanFungsional: "",
    pendidikanTerakhir: "",
    tahunLulus: "",
  });
  const [derivedData, setDerivedData] = useState({
    tahunLahir: "",
    bulanLahir: "",
    tanggalLahir: "",
  });

  const handleNIPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, nip: value });
    setDerivedData(parseNIP(value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEmployee: Employee = {
      id: Date.now().toString(),
      ...formData,
      ...derivedData,
    };
    addEmployee(newEmployee);
    setIsFormOpen(false);
    setFormData({
      nama: "",
      gelarDepan: "",
      gelarBelakang: "",
      nip: "",
      tempatLahir: "",
      tmtCpns: "",
      pangkatGolongan: "",
      jabatanFungsional: "",
      tmtPangkatGolongan: "",
      tmtJabatanFungsional: "",
      pendidikanTerakhir: "",
      tahunLulus: "",
    });
    setDerivedData({ tahunLahir: "", bulanLahir: "", tanggalLahir: "" });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: "binary" });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);

      data.forEach((row: any) => {
        // Basic mapping - assumes column headers match loosely or standard names
        // You might want to add more robust mapping logic here
        const nip = row["NIP"] || row["nip"] || "";
        const derived = parseNIP(nip.toString());
        
        const newEmployee: Employee = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          nama: row["Nama"] || row["nama"] || "",
          gelarDepan: row["Gelar Depan"] || row["gelarDepan"] || "",
          gelarBelakang: row["Gelar Belakang"] || row["gelarBelakang"] || "",
          nip: nip.toString(),
          tempatLahir: row["Tempat Lahir"] || row["tempatLahir"] || "",
          ...derived,
          tmtCpns: row["TMT CPNS"] || row["tmtCpns"] || "",
          pangkatGolongan: row["Pangkat/Golongan"] || row["pangkatGolongan"] || "",
          jabatanFungsional: row["Jabatan Fungsional"] || row["jabatanFungsional"] || "",
          tmtPangkatGolongan: row["TMT Pangkat"] || row["tmtPangkatGolongan"] || "",
          tmtJabatanFungsional: row["TMT Jabatan"] || row["tmtJabatanFungsional"] || "",
          pendidikanTerakhir: row["Pendidikan Terakhir"] || row["pendidikanTerakhir"] || "",
          tahunLulus: row["Tahun Lulus"] || row["tahunLulus"] || "",
        };

        // Simple validation
        if (newEmployee.nama && newEmployee.nip) {
          addEmployee(newEmployee);
        }
      });
      
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = "";
      alert(`Berhasil mengimport ${data.length} data pegawai.`);
    };
    reader.readAsBinaryString(file);
  };

  const handleDelete = (id: string) => {
    removeEmployee(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Master Data Pegawai</h1>
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImport}
            accept=".xlsx, .xls"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            <Upload className="h-4 w-4" />
            Import Excel
          </button>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Tambah Pegawai
          </button>
        </div>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Tambah Pegawai</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                
                {/* Gelar Depan & Belakang */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Gelar Depan
                  </label>
                  <input
                    type="text"
                    value={formData.gelarDepan}
                    onChange={(e) => setFormData({ ...formData, gelarDepan: e.target.value })}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Contoh: Dr., Prof."
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Gelar Belakang
                  </label>
                  <input
                    type="text"
                    value={formData.gelarBelakang}
                    onChange={(e) => setFormData({ ...formData, gelarBelakang: e.target.value })}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Contoh: S.Kom, M.T"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    NIP
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nip}
                    onChange={handleNIPChange}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    placeholder="Contoh: 19900101..."
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    Tanggal lahir akan otomatis terisi dari NIP
                  </p>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) =>
                      setFormData({ ...formData, nama: e.target.value })
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.tempatLahir}
                    onChange={(e) =>
                      setFormData({ ...formData, tempatLahir: e.target.value })
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      TMT CPNS
                    </label>
                    <input
                      type="date"
                      value={formData.tmtCpns}
                      onChange={(e) =>
                        setFormData({ ...formData, tmtCpns: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Pangkat & Golongan
                    </label>
                    <select
                      value={formData.pangkatGolongan}
                      onChange={(e) =>
                        setFormData({ ...formData, pangkatGolongan: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">Pilih Pangkat/Golongan</option>
                      <optgroup label="Golongan II (Pengatur)">
                        <option value="Pengatur Muda (IIa)">Pengatur Muda (IIa)</option>
                        <option value="Pengatur Muda Tingkat I (IIb)">Pengatur Muda Tingkat I (IIb)</option>
                        <option value="Pengatur (IIc)">Pengatur (IIc)</option>
                        <option value="Pengatur Tingkat I (IId)">Pengatur Tingkat I (IId)</option>
                      </optgroup>
                      <optgroup label="Golongan III (Penata)">
                        <option value="Penata Muda (IIIa)">Penata Muda (IIIa)</option>
                        <option value="Penata Muda Tingkat I (IIIb)">Penata Muda Tingkat I (IIIb)</option>
                        <option value="Penata (IIIc)">Penata (IIIc)</option>
                        <option value="Penata Tingkat I (IIId)">Penata Tingkat I (IIId)</option>
                      </optgroup>
                      <optgroup label="Golongan IV (Pembina)">
                        <option value="Pembina (IVa)">Pembina (IVa)</option>
                        <option value="Pembina Tingkat I (IVb)">Pembina Tingkat I (IVb)</option>
                        <option value="Pembina Utama Muda (IVc)">Pembina Utama Muda (IVc)</option>
                        <option value="Pembina Utama Madya (IVd)">Pembina Utama Madya (IVd)</option>
                        <option value="Pembina Utama (IVe)">Pembina Utama (IVe)</option>
                      </optgroup>
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      TMT Pangkat Golongan
                    </label>
                    <input
                      type="date"
                      value={formData.tmtPangkatGolongan}
                      onChange={(e) =>
                        setFormData({ ...formData, tmtPangkatGolongan: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Jabatan Fungsional
                    </label>
                    <select
                      value={formData.jabatanFungsional}
                      onChange={(e) =>
                        setFormData({ ...formData, jabatanFungsional: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">Pilih Jabatan</option>
                      <option value="Asisten Ahli">Asisten Ahli</option>
                      <option value="Lektor">Lektor</option>
                      <option value="Lektor Kepala">Lektor Kepala</option>
                      <option value="Guru Besar">Guru Besar</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      TMT Jabatan Fungsional
                    </label>
                    <input
                      type="date"
                      value={formData.tmtJabatanFungsional}
                      onChange={(e) =>
                        setFormData({ ...formData, tmtJabatanFungsional: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Pendidikan Terakhir
                    </label>
                    <select
                      value={formData.pendidikanTerakhir}
                      onChange={(e) =>
                        setFormData({ ...formData, pendidikanTerakhir: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    >
                      <option value="">Pilih Pendidikan</option>
                      <option value="S1">S1</option>
                      <option value="S2">S2</option>
                      <option value="S3">S3</option>
                      <option value="Spesialis">Spesialis</option>
                      <option value="Sub Spesialis">Sub Spesialis</option>
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Tahun Lulus
                    </label>
                    <input
                      type="number"
                      value={formData.tahunLulus}
                      onChange={(e) =>
                        setFormData({ ...formData, tahunLulus: e.target.value })
                      }
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 rounded-md bg-gray-50 p-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500">
                    Tanggal Lahir
                  </label>
                  <p className="font-semibold text-gray-900">
                    {derivedData.tanggalLahir || "-"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500">
                    Bulan Lahir
                  </label>
                  <p className="font-semibold text-gray-900">
                    {derivedData.bulanLahir || "-"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500">
                    Tahun Lahir
                  </label>
                  <p className="font-semibold text-gray-900">
                    {derivedData.tahunLahir || "-"}
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 mt-6">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3 whitespace-nowrap">Nama / NIP</th>
                <th className="px-6 py-3 whitespace-nowrap">Jabatan & Pangkat</th>
                <th className="px-6 py-3 whitespace-nowrap">Pendidikan</th>
                <th className="px-6 py-3 whitespace-nowrap">TTL</th>
                <th className="px-6 py-3 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {employees.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    Belum ada data pegawai.
                  </td>
                </tr>
              ) : (
                employees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {employee.gelarDepan ? `${employee.gelarDepan} ` : ""}
                        {employee.nama}
                        {employee.gelarBelakang ? `, ${employee.gelarBelakang}` : ""}
                      </div>
                      <div className="text-xs text-gray-500">{employee.nip}</div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="text-gray-900">{employee.jabatanFungsional || "-"}</div>
                        <div className="text-xs text-gray-500">{employee.pangkatGolongan || "-"}</div>
                    </td>
                    <td className="px-6 py-4">
                        <div className="text-gray-900">{employee.pendidikanTerakhir || "-"}</div>
                        <div className="text-xs text-gray-500">{employee.tahunLulus ? `Lulus Th. ${employee.tahunLulus}` : ""}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{employee.tempatLahir}</div>
                      <div className="text-xs text-gray-500">
                        {employee.tanggalLahir}-{employee.bulanLahir}-{employee.tahunLahir}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(employee.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
