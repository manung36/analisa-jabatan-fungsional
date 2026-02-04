export interface Employee {
  id: string;
  nama: string;
  gelarDepan: string;
  gelarBelakang: string;
  nip: string;
  tempatLahir: string;
  tanggalLahir: string; // derived
  bulanLahir: string;   // derived
  tahunLahir: string;   // derived
  
  // New fields
  tmtCpns: string;
  pangkatGolongan: string;
  jabatanFungsional: string;
  tmtPangkatGolongan: string;
  tmtJabatanFungsional: string;
  pendidikanTerakhir: string;
  tahunLulus: string;
  createdAt?: string;
  updatedAt?: string;
}
