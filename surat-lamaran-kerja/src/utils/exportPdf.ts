import type { LetterFormat } from '@/types/cover-letter';

interface ExportPdfParams {
  documentElement: HTMLElement;
  namaPelamar: string;
  format: LetterFormat;
}

export async function exportCoverLetterToPdf({
  documentElement,
  namaPelamar,
  format,
}: ExportPdfParams): Promise<void> {
  const html2pdfModule = await import('html2pdf.js');
  const html2pdf = html2pdfModule.default;

  const clone = documentElement.cloneNode(true) as HTMLElement;
  clone.style.boxShadow = 'none';
  clone.style.margin = '0';
  // Kunci tinggi tepat 296.5mm agar tidak meluber 1px menjadi halaman ke-2 di html2pdf
  clone.style.height = '296.5mm';
  clone.style.minHeight = '296.5mm';
  clone.style.overflow = 'hidden';

  // Pastikan placeholder (tanda tangan & penanda kolom kosong) tidak ikut tercetak di PDF
  const placeholders = clone.querySelectorAll<HTMLElement>(
    '[data-ttd-placeholder], [data-preview-placeholder]'
  );
  placeholders.forEach((el) => {
    el.style.opacity = '0';
  });

  const cleanName = namaPelamar.trim() || 'Pelamar';
  const formatLabel = format === 'umum' ? 'Umum' : 'Naratif';
  const filename = `Surat_Lamaran_${formatLabel}_${cleanName.replace(/\s+/g, '_')}.pdf`;

  await html2pdf()
    .set({
      margin: 0,
      filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        scrollY: 0,
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    })
    .from(clone)
    .save();
}
