'use client';

import type { MobileTab } from '@/types/cover-letter';

interface MobileTabSwitcherProps {
  activeTab: MobileTab;
  onChangeTab: (tab: MobileTab) => void;
}

export function MobileTabSwitcher({
  activeTab,
  onChangeTab,
}: MobileTabSwitcherProps) {
  return (
    <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex gap-2 sticky top-16 z-20">
      <button
        type="button"
        onClick={() => onChangeTab('edit')}
        className={`flex-1 py-2 text-sm font-semibold rounded-md border transition ${
          activeTab === 'edit'
            ? 'bg-blue-50 text-blue-700 border-blue-200'
            : 'text-slate-600 hover:bg-slate-50 border-transparent'
        }`}
      >
        ✏️ Isi Data Surat
      </button>
      <button
        type="button"
        onClick={() => onChangeTab('preview')}
        className={`flex-1 py-2 text-sm font-semibold rounded-md border transition ${
          activeTab === 'preview'
            ? 'bg-blue-50 text-blue-700 border-blue-200'
            : 'text-slate-600 hover:bg-slate-50 border-transparent'
        }`}
      >
        📄 Pratinjau A4
      </button>
    </div>
  );
}
