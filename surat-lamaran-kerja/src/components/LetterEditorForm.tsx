'use client';

import { useRef, type ChangeEvent } from 'react';
import {
  PLACEHOLDER_COVER_LETTER,
  type CoverLetterData,
  type LetterFormat,
  type MobileTab,
} from '@/types/cover-letter';

interface LetterEditorFormProps {
  data: CoverLetterData;
  mobileTab: MobileTab;
  onChangeField: <K extends keyof CoverLetterData>(
    key: K,
    value: CoverLetterData[K]
  ) => void;
}

export function LetterEditorForm({
  data,
  mobileTab,
  onChangeField,
}: LetterEditorFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFormatChange = (format: LetterFormat) => {
    onChangeField('format', format);
  };

  const handleSignatureUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        onChangeField('signatureDataUrl', result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearSignature = () => {
    onChangeField('signatureDataUrl', null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      className={`${
        mobileTab === 'edit' ? 'block' : 'hidden'
      } lg:block lg:col-span-5 space-y-5`}
    >
      {/* Pilihan Format */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <label className="block text-sm font-bold text-slate-800 mb-3">
          Pilih Format Surat
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="formatSurat"
              value="umum"
              className="peer sr-only"
              checked={data.format === 'umum'}
              onChange={() => handleFormatChange('umum')}
            />
            <div className="p-3 rounded-lg border-2 border-slate-200 peer-checked:border-blue-600 peer-checked:bg-blue-50/50 transition text-center">
              <div className="font-semibold text-sm text-slate-900">
                Format Umum
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Dengan daftar biodata
              </div>
            </div>
          </label>
          <label className="cursor-pointer">
            <input
              type="radio"
              name="formatSurat"
              value="naratif"
              className="peer sr-only"
              checked={data.format === 'naratif'}
              onChange={() => handleFormatChange('naratif')}
            />
            <div className="p-3 rounded-lg border-2 border-slate-200 peer-checked:border-blue-600 peer-checked:bg-blue-50/50 transition text-center">
              <div className="font-semibold text-sm text-slate-900">
                Format Naratif
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                Paragraf kualifikasi
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* 1. Kepala Surat & Tujuan */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
          1. Tanggal &amp; Tujuan Surat
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="inp-tanggal"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Kota &amp; Tanggal
            </label>
            <input
              id="inp-tanggal"
              type="text"
              value={data.tanggal}
              placeholder={PLACEHOLDER_COVER_LETTER.tanggal}
              onChange={(e) => onChangeField('tanggal', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inp-perihal"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Perihal
            </label>
            <input
              id="inp-perihal"
              type="text"
              value={data.perihal}
              onChange={(e) => onChangeField('perihal', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="inp-kepada"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            Kepada Yth. (Jabatan / HRD)
          </label>
          <input
            id="inp-kepada"
            type="text"
            value={data.kepada}
            placeholder={PLACEHOLDER_COVER_LETTER.kepada}
            onChange={(e) => onChangeField('kepada', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="inp-alamat-pt"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            Alamat Perusahaan
          </label>
          <textarea
            id="inp-alamat-pt"
            rows={2}
            value={data.alamatPt}
            placeholder={PLACEHOLDER_COVER_LETTER.alamatPt}
            onChange={(e) => onChangeField('alamatPt', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* 2. Paragraf Pembuka */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
          2. Paragraf Pembuka
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="inp-pembuka-sumber"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Sumber Lowongan
            </label>
            <input
              id="inp-pembuka-sumber"
              type="text"
              value={data.pembukaSumber}
              placeholder={PLACEHOLDER_COVER_LETTER.pembukaSumber}
              onChange={(e) => onChangeField('pembukaSumber', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inp-pembuka-tanggal"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Tanggal Info Lowongan
            </label>
            <input
              id="inp-pembuka-tanggal"
              type="text"
              value={data.pembukaTanggal}
              placeholder={PLACEHOLDER_COVER_LETTER.pembukaTanggal}
              onChange={(e) => onChangeField('pembukaTanggal', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inp-pembuka-posisi"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Posisi yang Dilamar
            </label>
            <input
              id="inp-pembuka-posisi"
              type="text"
              value={data.pembukaPosisi}
              placeholder={PLACEHOLDER_COVER_LETTER.pembukaPosisi}
              onChange={(e) => onChangeField('pembukaPosisi', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="inp-pembuka-perusahaan"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Nama Perusahaan
            </label>
            <input
              id="inp-pembuka-perusahaan"
              type="text"
              value={data.pembukaPerusahaan}
              placeholder={PLACEHOLDER_COVER_LETTER.pembukaPerusahaan}
              onChange={(e) =>
                onChangeField('pembukaPerusahaan', e.target.value)
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>
        <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 leading-relaxed">
          Kalimat otomatis:{' '}
          <span className="text-slate-700">
            Berdasarkan informasi lowongan di{' '}
            <strong className="font-medium text-slate-900">
              {data.pembukaSumber || PLACEHOLDER_COVER_LETTER.pembukaSumber}
            </strong>{' '}
            tanggal{' '}
            <strong className="font-medium text-slate-900">
              {data.pembukaTanggal || PLACEHOLDER_COVER_LETTER.pembukaTanggal}
            </strong>
            , saya bermaksud melamar posisi{' '}
            <strong className="font-medium text-slate-900">
              {data.pembukaPosisi || PLACEHOLDER_COVER_LETTER.pembukaPosisi}
            </strong>{' '}
            di{' '}
            <strong className="font-medium text-slate-900">
              {data.pembukaPerusahaan ||
                PLACEHOLDER_COVER_LETTER.pembukaPerusahaan}
            </strong>
            .
          </span>
        </p>
      </div>

      {/* 3A. Badan Surat (Format Umum) */}
      {data.format === 'umum' ? (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
            3. Data Diri &amp; Kualifikasi (Format Umum)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="inp-umum-nama"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Nama Lengkap
              </label>
              <input
                id="inp-umum-nama"
                type="text"
                value={data.nama}
                placeholder={PLACEHOLDER_COVER_LETTER.nama}
                onChange={(e) => onChangeField('nama', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inp-umum-ttl"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Tempat, Tanggal Lahir
              </label>
              <input
                id="inp-umum-ttl"
                type="text"
                value={data.ttl}
                placeholder={PLACEHOLDER_COVER_LETTER.ttl}
                onChange={(e) => onChangeField('ttl', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inp-umum-pendidikan"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Pendidikan Terakhir
              </label>
              <input
                id="inp-umum-pendidikan"
                type="text"
                value={data.pendidikan}
                placeholder={PLACEHOLDER_COVER_LETTER.pendidikan}
                onChange={(e) => onChangeField('pendidikan', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inp-umum-hp"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                No. HP / WhatsApp
              </label>
              <input
                id="inp-umum-hp"
                type="text"
                value={data.hp}
                placeholder={PLACEHOLDER_COVER_LETTER.hp}
                onChange={(e) => onChangeField('hp', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="inp-umum-email"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Email
              </label>
              <input
                id="inp-umum-email"
                type="text"
                value={data.email}
                placeholder={PLACEHOLDER_COVER_LETTER.email}
                onChange={(e) => onChangeField('email', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="inp-umum-alamat"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Alamat Domisili
              </label>
              <input
                id="inp-umum-alamat"
                type="text"
                value={data.alamat}
                placeholder={PLACEHOLDER_COVER_LETTER.alamat}
                onChange={(e) => onChangeField('alamat', e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="inp-umum-kualifikasi"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Kalimat Singkat Kualifikasi / Pengalaman
            </label>
            <textarea
              id="inp-umum-kualifikasi"
              rows={2}
              value={data.kualifikasiUmum}
              placeholder={PLACEHOLDER_COVER_LETTER.kualifikasiUmum}
              onChange={(e) => onChangeField('kualifikasiUmum', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>
      ) : (
        /* 3B. Badan Surat (Format Naratif) */
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
            3. Paragraf Kualifikasi (Format Naratif)
          </h2>
          <div>
            <label
              htmlFor="inp-naratif-kualifikasi"
              className="block text-xs font-medium text-slate-600 mb-1"
            >
              Paragraf Kualifikasi &amp; Pencapaian
            </label>
            <textarea
              id="inp-naratif-kualifikasi"
              rows={5}
              value={data.kualifikasiNaratif}
              placeholder={PLACEHOLDER_COVER_LETTER.kualifikasiNaratif}
              onChange={(e) =>
                onChangeField('kualifikasiNaratif', e.target.value)
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={data.showKontakBawah}
                onChange={(e) =>
                  onChangeField('showKontakBawah', e.target.checked)
                }
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs font-medium text-slate-700">
                Tampilkan No. HP &amp; Email di bawah nama tanda tangan
              </span>
            </label>
          </div>
          {data.showKontakBawah && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label
                  htmlFor="inp-naratif-hp"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  No. HP / WhatsApp
                </label>
                <input
                  id="inp-naratif-hp"
                  type="text"
                  value={data.hp}
                  placeholder={PLACEHOLDER_COVER_LETTER.hp}
                  onChange={(e) => onChangeField('hp', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inp-naratif-email"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Email
                </label>
                <input
                  id="inp-naratif-email"
                  type="text"
                  value={data.email}
                  placeholder={PLACEHOLDER_COVER_LETTER.email}
                  onChange={(e) => onChangeField('email', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Lampiran & Penutup */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
          4. Lampiran &amp; Penutup
        </h2>
        <div>
          <label
            htmlFor="inp-lampiran"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            Daftar Lampiran (Satu item per baris)
          </label>
          <textarea
            id="inp-lampiran"
            rows={5}
            value={data.lampiran}
            onChange={(e) => onChangeField('lampiran', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="inp-penutup"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            Paragraf Penutup
          </label>
          <textarea
            id="inp-penutup"
            rows={2}
            value={data.penutup}
            onChange={(e) => onChangeField('penutup', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* 5. Tanda Tangan & Nama */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="font-bold text-sm text-slate-800 border-b border-slate-100 pb-2">
          5. Tanda Tangan &amp; Nama Terang
        </h2>
        <div>
          <label
            htmlFor="inp-nama-ttd"
            className="block text-xs font-medium text-slate-600 mb-1"
          >
            Nama Pengirim (Tanda Tangan)
          </label>
          <input
            id="inp-nama-ttd"
            type="text"
            value={data.nama}
            placeholder={PLACEHOLDER_COVER_LETTER.nama}
            onChange={(e) => onChangeField('nama', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Upload File Tanda Tangan (PNG / JPG Transparan)
          </label>
          <div className="flex items-center gap-3">
            <label className="flex-1 cursor-pointer bg-slate-50 hover:bg-slate-100 border border-dashed border-slate-300 rounded-lg px-3 py-2.5 text-center transition">
              <span className="text-xs font-medium text-blue-600">
                Pilih Gambar Tanda Tangan...
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleSignatureUpload}
              />
            </label>
            {data.signatureDataUrl && (
              <button
                type="button"
                onClick={handleClearSignature}
                className="px-3 py-2.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
              >
                Hapus
              </button>
            )}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Gunakan gambar tanda tangan berlatar putih bersih atau transparan
            (PNG) agar menyatu dengan kertas.
          </p>
        </div>
      </div>
    </div>
  );
}
