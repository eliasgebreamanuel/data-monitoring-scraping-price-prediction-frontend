

'use client';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function DetailHeader({ id }: { id: string }) {
  return (
    <header className="flex w-full items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <Link href="/projects" className="p-2 hover:bg-white rounded-full border border-transparent hover:border-[#DFE4EA] transition">
          <ChevronLeft size={24} className="text-[#1E293B]" />
        </Link>
        <h1 className="text-[24px] font-bold text-[#1E293B]">Project Details</h1>
      </div>

      <div className="flex gap-3">
         <Link href={`/projects/edit/${id}`}>
            <button className="h-[44px] rounded-lg border border-[#DFE4EA] bg-white px-6 text-[14px] font-medium text-[#1E293B] hover:bg-gray-50">
              Edit Project
            </button>
         </Link>
      </div>
    </header>
  );
}