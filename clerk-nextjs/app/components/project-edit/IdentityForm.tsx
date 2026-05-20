

'use client';
import { ChevronDown } from 'lucide-react';

export default function IdentityForm({ form, updateForm }: any) {
  return (
    <div className="space-y-6">
      <h2 className="text-[14px] font-bold text-[#1E293B]">Identity and Scope</h2>
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Project Name *</label>
          <input className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="Placeholder" value={form.project_name} onChange={(e) => updateForm({ project_name: e.target.value })} />
          <p className="text-[12px] text-[#8899A8]">(minimum 10 characters)</p>
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Country *</label>
          <div className="relative">
            <select className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] appearance-none bg-white" value={form.country} onChange={(e) => updateForm({ country: e.target.value })}>
              <option value="Ethiopia">Ethiopia</option>
              <option value="USA">USA</option>
            </select>
            <ChevronDown className="absolute right-4 top-3 text-[#8899A8]" size={18} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">City *</label>
          <input className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="Placeholder" value={form.city} onChange={(e) => updateForm({ city: e.target.value })} />
        </div>

        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Site Address *</label>
          <input className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="Placeholder" value={form.address} onChange={(e) => updateForm({ address: e.target.value })} />
        </div>

        <div className="space-y-1.5 pt-2">
          <label className="text-[14px] font-medium text-[#11181C]">Scope Of Work *</label>
          <textarea className="w-full min-h-[143px] border border-[#DFE4EA] rounded-lg p-4 text-[14px] text-slate-700" placeholder="Rich Text, Autosave" value={form.scope_of_work} onChange={(e) => updateForm({ scope_of_work: e.target.value })} />
        </div>
      </div>
    </div>
  );
}
