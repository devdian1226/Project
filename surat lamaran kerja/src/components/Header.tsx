'use client';

interface HeaderProps {
  isExporting: boolean;
  onDownloadPdf: () => void;
}

export function Header({ isExporting, onDownloadPdf }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-base sm:text-lg text-slate-900 leading-tight">
              Surat Lamaran Kerja
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              Standar Kertas A4 • Format Umum &amp; Naratif
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDownloadPdf}
          disabled={isExporting}
          className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-75 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-2 transition cursor-pointer"
        >
          {isExporting ? (
            <span className="animate-pulse">Menyiapkan PDF...</span>
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Simpan PDF (A4)</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
