
'use client';

export default function SchedulingForm({ form, updateForm }: any) {
  return (
    <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6">
      <p className="font-['Inter'] text-[14px] font-semibold text-[#1E293B]">Section E Scheduling & Milestones</p>
      
      <div className="grid grid-cols-12 gap-8 items-end">
        <div className="col-span-6 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Milestone Title <span className="text-red-500">*</span></label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px]" 
            placeholder="e.g. Groundbreaking"
            value={form.milestones_title}
            onChange={(e) => updateForm({ milestones_title: e.target.value })}
          />
        </div>
        <div className="col-span-3 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Start Date <span className="text-red-500">*</span></label>
          <input 
            type="date" 
            className="h-[45px] w-full rounded-lg border border-[#DFE4EA] px-4 text-[13px]"
            value={form.milestone_start_date}
            onChange={(e) => updateForm({ milestone_start_date: e.target.value, start_date: e.target.value })}
          />
        </div>
        <div className="col-span-3 flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">End Date <span className="text-red-500">*</span></label>
          <input 
            type="date" 
            className="h-[45px] w-full rounded-lg border border-[#DFE4EA] px-4 text-[13px]"
            value={form.milestone_end_date}
            onChange={(e) => updateForm({ milestone_end_date: e.target.value, completion_date: e.target.value, final_occupancy_date: e.target.value })}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-[13px] font-medium text-[#11181C]">Milestone Description <span className="text-red-500">*</span></label>
        <textarea 
            className="min-h-[110px] rounded-lg border border-[#DFE4EA] p-4 text-[13px]" 
            placeholder="Describe this milestone..."
            value={form.milestone_description}
            onChange={(e) => updateForm({ milestone_description: e.target.value })}
        />
      </div>
    </div>
  );
}