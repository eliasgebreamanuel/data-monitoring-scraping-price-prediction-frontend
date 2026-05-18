

'use client';

export default function IdentityForm({ form, updateForm }: { form: any; updateForm: any }) {
  if (!form) return null;

  return (
    <div className="flex-1 space-y-6">
      <p className="font-['Inter'] text-[14px] font-semibold text-[#1E293B]">Section C Identity and Scope</p>
      
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Project Name <span className="text-red-500">*</span></label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none focus:border-[#1E293B]" 
            value={form.project_name} 
            onChange={(e) => updateForm({ project_name: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Site Address</label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none" 
            value={form.address} 
            onChange={(e) => updateForm({ address: e.target.value })}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Project Type <span className="text-red-500">*</span></label>
          <select 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none bg-white"
            value={form.project_type}
            onChange={(e) => updateForm({ project_type: e.target.value })}
          >
            <option value="Commercial">Commercial</option>
            <option value="Residential">Residential</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 pt-4">
          <label className="text-[13px] font-medium text-[#11181C]">Scope Of Work <span className="text-red-500">*</span></label>
          <textarea 
            className="min-h-[160px] rounded-lg border border-[#DFE4EA] p-4 text-[13px] outline-none focus:border-[#1E293B]"
            value={form.scope_of_work}
            onChange={(e) => updateForm({ scope_of_work: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}