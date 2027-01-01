export type LetterFormat = 'umum' | 'naratif';
export type MobileTab = 'edit' | 'preview';

export interface CoverLetterData {
  format: LetterFormat;
  tanggal: string;
  perihal: string;
  kepada: string;
  alamatPt: string;
  pembukaSumber: string;
  pembukaTanggal: string;
  pembukaPosisi: string;
  pembukaPerusahaan: string;
  nama: string;
  ttl: string;
  pendidikan: string;
  hp: string;
  email: string;
  alamat: string;
  kualifikasiUmum: string;
  kualifikasiNaratif: string;
  showKontakBawah: boolean;
  lampiran: string;
  penutup: string;
  signatureDataUrl: string | null;
}

export const PLACEHOLDER_COVER_LETTER = {
  tanggal: 'Bandung, 15 Juni 2025',
  kepada: 'HRD Manager PT Kreasi Digital Nusantara',
  alamatPt: 'Jl. Asia Afrika No. 123, Kota Bandung\nJawa Barat',
  pembukaSumber: 'LinkedIn',
  pembukaTanggal: '12 Juni 2025',
  pembukaPosisi: 'Staff Marketing Digital',
  pembukaPerusahaan: 'PT Kreasi Digital Nusantara',
  nama: 'Rina Amelia Putri',
  ttl: 'Bandung, 14 Agustus 2001',
  pendidikan: 'S-1 Ilmu Komunikasi Universitas Padjadjaran',
  hp: '0812-3456-7890',
  email: 'rina.amelia@email.com',
  alamat: 'Jl. Dipatiukur No. 45, Coblong, Kota Bandung',
  kualifikasiUmum:
    'Saya memiliki pengalaman 1 tahun sebagai Social Media Specialist serta menguasai Google Analytics dan Meta Ads Manager.',
  kualifikasiNaratif:
    'Saya lulusan S-1 Ilmu Komunikasi Universitas Padjadjaran (IPK 3,72) dengan pengalaman 1 tahun sebagai Social Media Specialist. Saya berhasil meningkatkan engagement rate klien dari 1,2% menjadi 4,8% dalam 6 bulan. Saya menguasai Google Analytics, Meta Ads Manager, dan bersertifikasi HubSpot Content Marketing.',
} as const;

export const INITIAL_COVER_LETTER_DATA: CoverLetterData = {
  format: 'umum',
  tanggal: '',
  perihal: 'Lamaran Pekerjaan',
  kepada: '',
  alamatPt: '',
  pembukaSumber: '',
  pembukaTanggal: '',
  pembukaPosisi: '',
  pembukaPerusahaan: '',
  nama: '',
  ttl: '',
  pendidikan: '',
  hp: '',
  email: '',
  alamat: '',
  kualifikasiUmum: '',
  kualifikasiNaratif: '',
  showKontakBawah: true,
  lampiran: [
    'Daftar Riwayat Hidup (Curriculum Vitae)',
    'Fotokopi KTP',
    'Fotokopi Ijazah dan Transkrip Nilai',
    'Fotokopi Surat Keterangan Catatan Kepolisian (SKCK)',
    'Pas Foto Terbaru Ukuran 4x6 (2 Lembar)',
  ].join('\n'),
  penutup:
    'Besar harapan saya untuk dapat diberikan kesempatan wawancara. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.',
  signatureDataUrl: null,
};

export function parseLampiranItems(lampiranText: string): string[] {
  return lampiranText
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((item) => item.replace(/^\d+\.\s*/, ''));
}
