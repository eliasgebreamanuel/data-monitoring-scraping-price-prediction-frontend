'use client';

export default function IdentityForm() {
  return (
    <div className="flex-1 space-y-6">
      <p className="font-['Inter'] text-[14px] font-semibold text-[#1E293B]">Section C Identity and Scope</p>
      
      <div className="space-y-4">
        {/* Project Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Project Name <span className="text-red-500">*</span></label>
          <input className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none focus:border-[#1E293B]" defaultValue="Lumiere Office Building" />
          <p className="text-[11px] text-[#8899A8]">Project name (minimum 10 characters)</p>
        </div>

        {/* Site Address */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Site Address (Places Auto complete)</label>
          <input className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none" defaultValue="Bole Road, Addis Ababa, Ethiopia" />
        </div>

        {/* Project Type */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Project Type <span className="text-red-500">*</span></label>
          <select className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] outline-none appearance-none bg-white">
            <option>Commercial</option>
          </select>
        </div>

        {/* Scope of Work */}
        <div className="flex flex-col gap-1.5 pt-4">
          <label className="text-[13px] font-medium text-[#11181C]">Scope Of Work <span className="text-red-500">*</span></label>
          <textarea 
            className="min-h-[160px] rounded-lg border border-[#DFE4EA] p-4 text-[13px] outline-none focus:border-[#1E293B] leading-relaxed"
            defaultValue="Design and construction of a 10-story office building with basement parking..."
          />
        </div>
      </div>
    </div>
  );
}