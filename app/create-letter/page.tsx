"use client";

import { useState } from "react";
import { FileText, Send, Printer } from "lucide-react";

export default function CreateLetterPage() {
  const [formData, setFormData] = useState({
    nomorSurat: "",
    tanggalSurat: new Date().toISOString().split("T")[0],
    kepada: "",
    dari: "",
    perihal: "",
    isi: "",
  });

  const [previewMode, setPreviewMode] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Pembuatan Persuratan</h1>
        <div className="flex gap-2">
            <button
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
            <FileText className="h-4 w-4" />
            {previewMode ? "Mode Edit" : "Mode Preview"}
            </button>
            <button className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Send className="h-4 w-4" />
            Simpan Surat
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Form Section */}
        <div className={`space-y-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm ${previewMode ? 'hidden lg:block' : ''}`}>
          <h2 className="text-lg font-semibold text-gray-900">Form Surat</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Nomor Surat
              </label>
              <input
                type="text"
                name="nomorSurat"
                value={formData.nomorSurat}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                placeholder="001/SRT/2023"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Tanggal Surat
              </label>
              <input
                type="date"
                name="tanggalSurat"
                value={formData.tanggalSurat}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Kepada Yth.
            </label>
            <input
              type="text"
              name="kepada"
              value={formData.kepada}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Nama Penerima / Instansi"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Dari (Pengirim)
            </label>
            <input
              type="text"
              name="dari"
              value={formData.dari}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Nama Pengirim"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Perihal
            </label>
            <input
              type="text"
              name="perihal"
              value={formData.perihal}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Undangan Rapat..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Isi Surat
            </label>
            <textarea
              name="isi"
              value={formData.isi}
              onChange={handleChange}
              rows={10}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Tulis isi surat di sini..."
            />
          </div>
        </div>

        {/* Preview Section */}
        <div className={`rounded-lg border border-gray-200 bg-white p-8 shadow-sm ${!previewMode ? 'hidden lg:block' : ''}`}>
          <div className="mb-8 flex justify-between border-b border-gray-300 pb-4">
            <div>
              <h1 className="text-xl font-bold uppercase text-gray-900">KOP SURAT</h1>
              <p className="text-sm text-gray-500">Alamat Instansi, Kota, Kode Pos</p>
            </div>
            <div className="text-right">
                {/* Logo placeholder */}
               <div className="h-12 w-12 bg-gray-200 rounded-full ml-auto"></div>
            </div>
          </div>

          <div className="space-y-6 text-gray-900">
            <div className="flex justify-between">
                <div>
                    <p>Nomor: {formData.nomorSurat}</p>
                    <p>Perihal: {formData.perihal}</p>
                </div>
                <div>
                    <p>{formData.tanggalSurat}</p>
                </div>
            </div>

            <div className="mt-8">
                <p>Kepada Yth,</p>
                <p className="font-bold">{formData.kepada || "..."}</p>
                <p>di Tempat</p>
            </div>

            <div className="mt-8 min-h-[200px] whitespace-pre-wrap">
                {formData.isi || "Isi surat akan muncul di sini..."}
            </div>

            <div className="mt-12 flex justify-end">
                <div className="text-center">
                    <p className="mb-16">Hormat Kami,</p>
                    <p className="font-bold underline">{formData.dari || "(Nama Pengirim)"}</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
