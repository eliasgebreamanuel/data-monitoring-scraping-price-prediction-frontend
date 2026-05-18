'use client';

import { useRouter } from "next/navigation";

export default function ProjectHeader() {
    const router = useRouter();

  return (
    <header className="flex w-full items-center justify-between bg-white px-8 py-6 mb-8 rounded-lg shadow-sm">
      <div className="flex flex-col gap-1">
        <h1 className="font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
          Project Dashboard
        </h1>
        <p className="font-['Inter'] text-[12px] leading-[16px] tracking-[0.4px] text-[#8899A8]">
          Single source of truth for project validation and cost analysis
        </p>
      </div>

      <button className="h-[44px] rounded-[8px] bg-[#1E293B] px-6 font-['Inter'] text-[14px] font-medium text-white transition hover:bg-[#0f172a]"    onClick={() => router.push('/projects/create')}>
        Create New Project
      </button>
    </header>
  );
}