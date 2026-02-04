'use server'

import { prisma } from '@/lib/prisma';
import { Employee } from '@/types/employee';
import { revalidatePath } from 'next/cache';

// Map Prisma Employee to our Type Employee
// Prisma returns objects that match the schema.
// Our Employee type has derived fields which we might need to compute if they are not stored.
// In the schema I removed derived fields, so I need to compute them when returning.
// Or I can update the schema to include them if I want to store them.
// For now, I will re-compute them or just pass them if they are stored (I didn't store them).
// Wait, in my previous schema write I REMOVED derived fields (tanggalLahir, etc).
// So I need to compute them from NIP when fetching.

function mapEmployee(e: any): Employee {
  // Parse NIP to get birth date info
  // NIP format: YYYYMMDD...
  const nip = e.nip;
  let tanggalLahir = "";
  let bulanLahir = "";
  let tahunLahir = "";
  
  if (nip && nip.length >= 8) {
      tahunLahir = nip.substring(0, 4);
      bulanLahir = nip.substring(4, 6);
      tanggalLahir = nip.substring(6, 8);
  }

  return {
    ...e,
    tanggalLahir,
    bulanLahir,
    tahunLahir,
    createdAt: e.createdAt.toISOString(),
    updatedAt: e.updatedAt.toISOString(),
  };
}

export async function getEmployees() {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return employees.map(mapEmployee);
  } catch (error) {
    console.error("Failed to fetch employees:", error);
    return [];
  }
}

export async function createEmployee(data: Omit<Employee, 'id' | 'createdAt' | 'updatedAt' | 'tanggalLahir' | 'bulanLahir' | 'tahunLahir'>) {
  try {
    const employee = await prisma.employee.create({
      data: {
        nama: data.nama,
        gelarDepan: data.gelarDepan,
        gelarBelakang: data.gelarBelakang,
        nip: data.nip,
        tempatLahir: data.tempatLahir,
        tmtCpns: data.tmtCpns,
        pangkatGolongan: data.pangkatGolongan,
        jabatanFungsional: data.jabatanFungsional,
        tmtPangkatGolongan: data.tmtPangkatGolongan,
        tmtJabatanFungsional: data.tmtJabatanFungsional,
        pendidikanTerakhir: data.pendidikanTerakhir,
        tahunLulus: data.tahunLulus,
      }
    });
    revalidatePath('/master-data');
    return mapEmployee(employee);
  } catch (error) {
    console.error("Failed to create employee:", error);
    throw error;
  }
}

export async function updateEmployee(id: string, data: Partial<Employee>) {
  try {
    // Filter out derived/UI-only fields
    const { 
      tanggalLahir, bulanLahir, tahunLahir, createdAt, updatedAt, id: _id, 
      ...updateData 
    } = data as any;

    const employee = await prisma.employee.update({
      where: { id },
      data: updateData
    });
    revalidatePath('/master-data');
    return mapEmployee(employee);
  } catch (error) {
    console.error("Failed to update employee:", error);
    throw error;
  }
}

export async function deleteEmployee(id: string) {
  try {
    await prisma.employee.delete({
      where: { id }
    });
    revalidatePath('/master-data');
    return true;
  } catch (error) {
    console.error("Failed to delete employee:", error);
    throw error;
  }
}
