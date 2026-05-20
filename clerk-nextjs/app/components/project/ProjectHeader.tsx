'use client';

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProjectHeader() {
  const router = useRouter();

  return (
    <header 
      className="flex w-full items-center justify-between bg-white px-8 py-6 mb-8 rounded-[16px] shadow-sm border border-gray-100"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-bold leading-[125%] tracking-tight text-[#0B2D72]">
          Project Dashboard
        </h1>
        <p className="text-[14px] leading-[16px] text-[#BABABA]">
          Single source of truth for project validation and cost analysis
        </p>
      </div>

      <button 
        onClick={() => router.push('/projects/create')}
        className="flex items-center justify-center gap-[8px] w-[193px] h-[42px] bg-[#0B2D72] rounded-[8px] text-[#F5F5F5] transition-all duration-200 hover:bg-[#09245a] active:scale-95 shadow-md"
      >
        <Plus size={16} strokeWidth={2.5} className="text-[#F5F5F5]" />
        <span className="text-[14px] font-normal leading-[18px]">
          Create New Project
        </span>
      </button>
    </header>
  );
}