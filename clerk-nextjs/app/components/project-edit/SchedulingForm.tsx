
'use client';
import { Calendar, Plus } from 'lucide-react';

export default function SchedulingForm({ form, updateForm }: any) {
  return (
    <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6">
      <h2 className="text-[14px] font-bold text-[#1E293B]">Scheduling & Milestones</h2>
      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-6 space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Milestone Title *</label>
          <input className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="Placeholder" value={form.milestones_title} onChange={(e) => updateForm({ milestones_title: e.target.value })} />
        </div>
        <div className="col-span-3 space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Start Date *</label>
          <div className="relative"><input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] bg-white" value={form.start_date} onChange={(e) => updateForm({ start_date: e.target.value })} /><Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} /></div>
        </div>
        <div className="col-span-3 space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">End Date *</label>
          <div className="relative"><input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] bg-white" value={form.end_date} onChange={(e) => updateForm({ end_date: e.target.value })} /><Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} /></div>
        </div>
      </div>
      <div className="space-y-1.5">
        <label className="text-[14px] font-medium text-[#11181C]">Description *</label>
        <textarea className="w-full min-h-[167px] border border-[#DFE4EA] rounded-lg p-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="Rich Text, Autosave" value={form.milestone_description} onChange={(e) => updateForm({ milestone_description: e.target.value })} />
      </div>
      <button type="button" className="flex items-center gap-2 px-4 py-2 border border-[#DFE4EA] rounded-lg text-[15px] font-medium bg-white hover:bg-slate-50 transition"><Plus size={18} /> Add More</button>
    </div>
  );
}
