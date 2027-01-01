'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  parseLampiranItems,
  type CoverLetterData,
  type MobileTab,
} from '@/types/cover-letter';

interface A4PreviewProps {
  data: CoverLetterData;
  mobileTab: MobileTab;
  documentRef: React.RefObject<HTMLDivElement | null>;
}

function PreviewValue({
  value,
  dots = '....................',
  className = '',
}: {
  value: string;
  dots?: string;
  className?: string;
}) {
  if (value.trim()) {
    return <span className={className}>{value}</span>;
  }
  return (
    <span
      data-preview-placeholder="true"
      className={`text-slate-300 select-none ${className}`}
    >
      {dots}
    </span>
  );
}

export function A4Preview({ data, mobileTab, documentRef }: A4PreviewProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [wrapperHeight, setWrapperHeight] = useState<number | undefined>(
    undefined
  );

  const lampiranItems = parseLampiranItems(data.lampiran);

  const updateScale = useCallback(() => {
    const wrapper = wrapperRef.current;
    const doc = documentRef.current;
    if (!wrapper || !doc || wrapper.offsetParent === null) return;

    const availableWidth = wrapper.clientWidth;
    const a4WidthPx = doc.offsetWidth;
    const a4HeightPx = doc.offsetHeight;

    if (a4WidthPx === 0) return;

    if (availableWidth < a4WidthPx) {
      const nextScale = availableWidth / a4WidthPx;
      setScale(nextScale);
      setWrapperHeight(a4HeightPx * nextScale);
    } else {
      setScale(1);
      setWrapperHeight(a4HeightPx);
    }
  }, [documentRef]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      updateScale();
    });

    window.addEventListener('resize', updateScale);

    const wrapper = wrapperRef.current;
    let observer: ResizeObserver | undefined;
    if (wrapper && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        updateScale();
      });
      observer.observe(wrapper);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateScale);
      observer?.disconnect();
    };
  }, [updateScale, mobileTab]);

  return (
    <div
      className={`${
        mobileTab === 'preview' ? 'block' : 'hidden'
      } lg:block lg:col-span-7`}
    >
      <div className="bg-slate-200/80 p-3 sm:p-6 rounded-xl border border-slate-300 flex flex-col items-center">
        <div className="w-full flex items-center justify-between mb-3 px-1">
          <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Pratinjau Kertas A4 (210 × 297 mm)
          </span>
          <span className="text-xs text-slate-500">1 Halaman Paten</span>
        </div>

        {/* Responsive Scaler Container */}
        <div
          ref={wrapperRef}
          className="w-full overflow-hidden flex justify-center"
          style={wrapperHeight ? { height: `${wrapperHeight}px` } : undefined}
        >
          <div
            className="origin-top transition-transform duration-150"
            style={{ transform: `scale(${scale})` }}
          >
            {/* KERTAS A4 */}
            <div ref={documentRef} className="a4-paper">
              {/* Tanggal: Kanan Atas */}
              <div className="text-right mb-6">
                <div>
                  <PreviewValue value={data.tanggal} />
                </div>
              </div>

              {/* Perihal & Lampiran Singkat: Kiri */}
              <div className="mb-5">
                <table>
                  <tbody>
                    <tr>
                      <td style={{ width: '75px' }}>Perihal</td>
                      <td style={{ width: '15px' }}>:</td>
                      <td>
                        <PreviewValue value={data.perihal} />
                      </td>
                    </tr>
                    <tr>
                      <td>Lampiran</td>
                      <td>:</td>
                      <td>
                        {lampiranItems.length > 0
                          ? `${lampiranItems.length} berkas`
                          : '-'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Alamat Tujuan: Kiri */}
              <div className="mb-6">
                <div>Kepada Yth.</div>
                <div className="font-normal">
                  <PreviewValue
                    value={data.kepada}
                    dots=".............................."
                  />
                </div>
                <div className="whitespace-pre-line">
                  <PreviewValue
                    value={data.alamatPt}
                    dots=".............................."
                  />
                </div>
              </div>

              {/* Salam Pembuka: Kiri */}
              <div className="mb-3">Dengan hormat,</div>

              {/* Paragraf Pembuka: Kiri, menjorok 1cm */}
              <p className="indent-1cm text-justify mb-3">
                Berdasarkan informasi lowongan di{' '}
                <PreviewValue value={data.pembukaSumber} dots="............" />{' '}
                tanggal{' '}
                <PreviewValue value={data.pembukaTanggal} dots="............" />,
                saya bermaksud melamar posisi{' '}
                <PreviewValue
                  value={data.pembukaPosisi}
                  dots=".................."
                />{' '}
                di{' '}
                <PreviewValue
                  value={data.pembukaPerusahaan}
                  dots="......................"
                />
                .
              </p>

              {/* BADAN SURAT: FORMAT UMUM */}
              {data.format === 'umum' ? (
                <div className="mb-3">
                  <div className="indent-1cm mb-1">
                    Adapun data diri saya adalah sebagai berikut:
                  </div>
                  <table className="biodata-table">
                    <tbody>
                      <tr>
                        <td className="biodata-label">Nama</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.nama} />
                        </td>
                      </tr>
                      <tr>
                        <td className="biodata-label">Tempat, Tanggal Lahir</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.ttl} />
                        </td>
                      </tr>
                      <tr>
                        <td className="biodata-label">Pendidikan Terakhir</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.pendidikan} />
                        </td>
                      </tr>
                      <tr>
                        <td className="biodata-label">No. HP / WhatsApp</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.hp} />
                        </td>
                      </tr>
                      <tr>
                        <td className="biodata-label">Email</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.email} />
                        </td>
                      </tr>
                      <tr>
                        <td className="biodata-label">Alamat</td>
                        <td className="biodata-colon">:</td>
                        <td className="biodata-value">
                          <PreviewValue value={data.alamat} />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="indent-1cm text-justify mt-2">
                    <PreviewValue
                      value={data.kualifikasiUmum}
                      dots=".........................................................."
                    />
                  </p>
                </div>
              ) : (
                /* BADAN SURAT: FORMAT NARATIF */
                <div className="mb-3">
                  <p className="indent-1cm text-justify">
                    <PreviewValue
                      value={data.kualifikasiNaratif}
                      dots="...................................................................................................."
                    />
                  </p>
                </div>
              )}

              {/* Lampiran: Kiri */}
              <div className="mb-3">
                <div className="indent-1cm mb-1">
                  Sebagai bahan pertimbangan, bersama ini saya lampirkan:
                </div>
                <ol className="list-decimal pl-12 space-y-0.5">
                  {lampiranItems.map((item, idx) => (
                    <li key={`${idx}-${item}`}>{item}</li>
                  ))}
                </ol>
              </div>

              {/* Penutup: Kiri */}
              <p className="indent-1cm text-justify mb-8">
                <PreviewValue value={data.penutup} />
              </p>

              {/* Salam Penutup, Tanda Tangan, Nama: Kanan Bawah sejajar pojok kanan tanggal */}
              <div className="flex justify-end mt-6">
                <div className="text-right">
                  <div>Hormat saya,</div>

                  {/* Area Tanda Tangan */}
                  <div className="h-20 flex items-center justify-end my-1">
                    {data.signatureDataUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={data.signatureDataUrl}
                        alt="Tanda Tangan"
                        className="max-h-20 max-w-[180px] object-contain mix-blend-multiply"
                      />
                    ) : (
                      <div
                        data-ttd-placeholder="true"
                        className="text-xs text-slate-300 italic select-none"
                      >
                        (tanda tangan)
                      </div>
                    )}
                  </div>

                  <div className="font-normal">
                    <PreviewValue value={data.nama} />
                  </div>

                  {/* Kontak opsional khusus Naratif */}
                  {data.format === 'naratif' && data.showKontakBawah && (
                    <div className="text-[11pt] leading-snug mt-0.5">
                      <div>
                        <PreviewValue value={data.hp} />
                      </div>
                      <div>
                        <PreviewValue value={data.email} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* END KERTAS A4 */}
          </div>
        </div>
      </div>
    </div>
  );
}
