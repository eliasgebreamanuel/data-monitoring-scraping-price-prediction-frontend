

'use client';
import Link from 'next/link';
import { ChevronLeft, Download, MoreVertical } from 'lucide-react';

export default function DetailHeader({ id }: { id: string }) {
  return (
    <header className="flex w-full items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <Link href="/projects" className="p-2 hover:bg-white rounded-full border border-transparent hover:border-[#DFE4EA] transition">
          <ChevronLeft size={24} className="text-[#1E293B]" />
        </Link>
        <h1 className="text-[24px] font-bold text-[#1E293B]">Project Details</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="h-[44px] rounded-lg border border-[#DFE4EA] bg-[#F4F4F5] px-6 text-[14px] font-medium text-[#1E293B] hover:bg-gray-200 flex items-center gap-2 transition">
          <Download size={16} />
          Share Project
        </button>
        <button
          aria-label="More actions"
          className="h-[44px] w-[44px] rounded-lg border border-[#DFE4EA] bg-white text-[#637381] hover:bg-gray-50 flex items-center justify-center transition"
        >
          <MoreVertical size={18} />
        </button>
      </div>
    </header>
  );
}