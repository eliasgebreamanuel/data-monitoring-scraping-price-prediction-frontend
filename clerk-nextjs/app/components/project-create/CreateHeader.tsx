'use client';
import { MoreVertical } from 'lucide-react';

export default function CreateHeader() {
  return (
    <div className="flex w-full items-center justify-between mb-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
          Create Project
        </h1>
        <p className="font-['Roboto'] text-[12px] text-[#8899A8]">
          Single source of truth for project validation and cost analysis
        </p>
      </div>
      <button className="flex h-[35px] w-[35px] items-center justify-center rounded-[4px] border border-[#DFE4EA] text-[#637381] hover:bg-gray-100">
        <MoreVertical size={18} />
      </button>
    </div>
  );
}