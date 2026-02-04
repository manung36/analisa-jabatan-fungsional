import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseNIP(nip: string) {
  if (!nip || nip.length < 8) {
    return {
      tahunLahir: "",
      bulanLahir: "",
      tanggalLahir: "",
    };
  }

  const tahunLahir = nip.substring(0, 4);
  const bulanLahir = nip.substring(4, 6);
  const tanggalLahir = nip.substring(6, 8);

  return {
    tahunLahir,
    bulanLahir,
    tanggalLahir,
  };
}
