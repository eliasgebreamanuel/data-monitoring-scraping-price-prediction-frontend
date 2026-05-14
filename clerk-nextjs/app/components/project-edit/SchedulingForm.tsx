'use client';
import { Calendar, Plus } from 'lucide-react';

export default function SchedulingForm() {
  return (
    <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6">
      <p className="font-['Inter'] text-[14px] font-semibold text-[#1E293B]">Section E Scheduling & Milestones</p>
      
      <div className="grid grid-cols-12 gap-8 items-end">
        <div className="col-span-6 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Milestone Title <span className="text-red-500">*</span></label>
          <input className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px]" defaultValue="Project Completion" />
        </div>
        <div className="col-span-3 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Start Date <span className="text-red-500">*</span></label>
          <div className="relative">
            <input type="date" className="h-[45px] w-full rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none" defaultValue="2026-05-08" />
          </div>
        </div>
        <div className="col-span-3 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">End Date <span className="text-red-500">*</span></label>
          <div className="relative">
            <input type="date" className="h-[45px] w-full rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none" defaultValue="2027-09-08" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-medium text-[#11181C]">Description <span className="text-red-500">*</span></label>
        <textarea className="min-h-[110px] rounded-lg border border-[#DFE4EA] p-4 text-[13px]" defaultValue="Modern mixed-use commercial building featuring 12 office floors..." />
      </div>

      <button className="flex items-center justify-center gap-2 h-[45px] px-8 rounded-lg border border-[#DFE4EA] text-[14px] font-medium text-[#1E293B] hover:bg-gray-50 transition">
        <Plus size={16}/> Add More
      </button>
    </div>
  );
}