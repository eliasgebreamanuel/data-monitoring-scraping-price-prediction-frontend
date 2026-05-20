'use client';
import Link from 'next/link';
import { ChevronLeft, MoreVertical, Upload } from 'lucide-react';

export default function DetailHeader({ id }: { id: string }) {
  return (
    <header className="flex w-full items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <Link href="/projects" className="p-2 hover:bg-white rounded-full border border-transparent hover:border-[#DFE4EA] transition">
          <ChevronLeft size={24} className="text-[#1E293B]" />
        </Link>
        <h1 className="text-[24px] font-bold text-[#1E293B]">Project Details</h1>
      </div>

      <div className="flex items-center gap-2">
        <Link href={`/projects/edit/${id}`}>
          <button className="h-[40px] rounded-lg border border-[#DFE4EA] bg-white px-4 text-[13px] font-medium text-[#637381] hover:bg-gray-50 flex items-center gap-2 transition">
            <Upload size={15} />
            Share Project
          </button>
        </Link>

        <button className="w-[40px] h-[40px] rounded-lg border border-[#DFE4EA] bg-white hover:bg-gray-50 flex items-center justify-center transition">
          <MoreVertical size={16} className="text-[#637381]" />
        </button>
      </div>
    </header>
  );
}