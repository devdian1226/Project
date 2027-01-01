'use client';

import { useCallback, useRef, useState } from 'react';
import {
  INITIAL_COVER_LETTER_DATA,
  type CoverLetterData,
  type MobileTab,
} from '@/types/cover-letter';
import { exportCoverLetterToPdf } from '@/utils/exportPdf';
import { A4Preview } from './A4Preview';
import { Header } from './Header';
import { LetterEditorForm } from './LetterEditorForm';
import { MobileTabSwitcher } from './MobileTabSwitcher';

export function CoverLetterGenerator() {
  const [data, setData] = useState<CoverLetterData>(INITIAL_COVER_LETTER_DATA);
  const [mobileTab, setMobileTab] = useState<MobileTab>('edit');
  const [isExporting, setIsExporting] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);

  const handleChangeField = useCallback(
    <K extends keyof CoverLetterData>(key: K, value: CoverLetterData[K]) => {
      setData((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const handleDownloadPdf = async () => {
    if (!documentRef.current || isExporting) return;

    setIsExporting(true);
    try {
      await exportCoverLetterToPdf({
        documentElement: documentRef.current,
        namaPelamar: data.nama,
        format: data.format,
      });
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat membuat PDF. Silakan coba lagi.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Header isExporting={isExporting} onDownloadPdf={handleDownloadPdf} />

      <MobileTabSwitcher activeTab={mobileTab} onChangeTab={setMobileTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <LetterEditorForm
            data={data}
            mobileTab={mobileTab}
            onChangeField={handleChangeField}
          />
          <A4Preview
            data={data}
            mobileTab={mobileTab}
            documentRef={documentRef}
          />
        </div>
      </main>
    </>
  );
}
