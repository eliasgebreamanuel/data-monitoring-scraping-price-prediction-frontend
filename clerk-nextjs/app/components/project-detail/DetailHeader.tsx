'use client';
import { Download, MoreVertical, Share2 } from 'lucide-react';

export default function DetailHeader() {
  return (
    <div className="flex w-full items-center justify-between mb-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
          Project details hub
        </h1>
        <p className="font-['Roboto'] text-[12px] text-[#8899A8]">
          Single source of truth for project validation and cost analysis
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="flex h-[35px] items-center gap-2 rounded-lg border border-[#DFE4EA] bg-[#F4F4F5] px-[15px] font-['Inter'] text-[14px] font-medium text-[#637381] transition hover:bg-gray-200">
          <Share2 size={16} />
          Share Project
        </button>
        <button className="flex h-[35px] w-[35px] items-center justify-center rounded-[4px] border border-[#DFE4EA] text-[#637381] hover:bg-gray-100">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}