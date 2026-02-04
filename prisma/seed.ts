import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const gelarsDepan = ["", "Dr.", "Prof.", "Ir.", "Drs.", "H.", "Hj."];
const gelarsBelakang = ["S.Kom", "M.Kom", "S.T", "M.T", "S.Si", "M.Si", "Ph.D", "S.Pd", "M.Pd"];
const kotas = ["Jakarta", "Bandung", "Surabaya", "Yogyakarta", "Semarang", "Medan", "Makassar", "Malang"];
const jabatans = ["Asisten Ahli", "Lektor", "Lektor Kepala", "Profesor", "Tenaga Pengajar"];
const pangkats = ["III/a", "III/b", "III/c", "III/d", "IV/a", "IV/b", "IV/c", "IV/d", "IV/e"];

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomNIP(birthYear: number, birthMonth: number, birthDate: number): string {
  const yyyy = birthYear.toString();
  const mm = birthMonth.toString().padStart(2, '0');
  const dd = birthDate.toString().padStart(2, '0');
  
  // Random join year (approx 20-30 years after birth)
  const joinYear = birthYear + 20 + Math.floor(Math.random() * 10);
  const joinMonth = Math.floor(Math.random() * 12) + 1;
  const joinMm = joinMonth.toString().padStart(2, '0');
  
  const gender = Math.floor(Math.random() * 2) + 1; // 1 or 2
  const seq = Math.floor(Math.random() * 999) + 1;
  const seqStr = seq.toString().padStart(3, '0');
  
  return `${yyyy}${mm}${dd}${joinYear}${joinMm}${gender}${seqStr}`;
}

async function main() {
  console.log('Start seeding...');

  // Clear existing data (optional, maybe user wants to append? User said "buatkan data dummy", usually implies adding)
  // But to avoid unique constraint errors on NIP if I re-run, I should be careful. 
  // For now, I'll just create new ones. I'll use a loop.

  const employeesData = [];

  for (let i = 1; i <= 36; i++) {
    const birthYear = 1970 + Math.floor(Math.random() * 30); // 1970 - 2000
    const birthMonth = Math.floor(Math.random() * 12) + 1;
    const birthDate = Math.floor(Math.random() * 28) + 1;
    
    const nip = generateRandomNIP(birthYear, birthMonth, birthDate);
    const nama = `Pegawai Dummy ${i}`;
    
    employeesData.push({
      nama: nama,
      gelarDepan: getRandomElement(gelarsDepan),
      gelarBelakang: getRandomElement(gelarsBelakang),
      nip: nip,
      tempatLahir: getRandomElement(kotas),
      tmtCpns: `${birthYear + 25}-01-01`, // Rough estimate
      pangkatGolongan: getRandomElement(pangkats),
      jabatanFungsional: getRandomElement(jabatans),
      tmtPangkatGolongan: `${2020 + Math.floor(Math.random() * 4)}-01-01`,
      tmtJabatanFungsional: `${2020 + Math.floor(Math.random() * 4)}-06-01`,
      pendidikanTerakhir: "S2/S3",
      tahunLulus: (birthYear + 24).toString(),
    });
  }

  for (const emp of employeesData) {
    try {
        // Check if NIP exists to avoid error
        const exists = await prisma.employee.findUnique({ where: { nip: emp.nip } });
        if (!exists) {
            await prisma.employee.create({ data: emp });
        }
    } catch (e) {
        console.error(`Error creating employee ${emp.nip}:`, e);
    }
  }

  console.log('Seeding finished.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
