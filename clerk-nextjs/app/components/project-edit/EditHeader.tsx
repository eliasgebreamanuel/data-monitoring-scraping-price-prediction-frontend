'use client';
import { MoreVertical } from 'lucide-react';

export default function EditHeader() {
  return (
    <div className="flex w-full items-center justify-between mb-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
          Edit Project
        </h1>
        <p className="font-['Roboto'] text-[12px] text-[#8899A8]">
          Update Project Information, metadata and reports
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="h-[35px] rounded-lg bg-[#1E293B] px-6 font-['Inter'] text-[14px] font-medium text-white transition hover:bg-slate-800">
          Save Changes
        </button>
        <button className="h-[35px] rounded-lg border border-[#1E293B] bg-white px-6 font-['Inter'] text-[14px] font-medium text-[#1E293B] transition hover:bg-gray-50">
          Cancel
        </button>
        <button className="flex h-[35px] w-[35px] items-center justify-center rounded-[4px] border border-[#DFE4EA] text-[#637381] hover:bg-gray-100">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}