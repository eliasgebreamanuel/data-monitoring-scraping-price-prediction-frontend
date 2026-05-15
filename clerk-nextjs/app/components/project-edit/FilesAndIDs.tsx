

'use client';
import { Download, Trash2, Plus, FileText } from 'lucide-react';

export default function FilesAndIDs({ form, updateForm }: any) {
  return (
    <div className="w-[530px] space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Contract Type <span className="text-red-500">*</span></label>
          <select 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white"
            value={form.contract_type}
            onChange={(e) => updateForm({ contract_type: e.target.value })}
          >
            <option value="Lump Sum">Lump Sum</option>
            <option value="Fixed Price">Fixed Price</option>
            <option value="Cost Plus">Cost Plus</option>
          </select>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Permit Numbers <span className="text-red-500">*</span></label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px]" 
            value={form.permit_numbers} 
            onChange={(e) => updateForm({ permit_numbers: e.target.value })}
            placeholder="P-101, B-202"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">System UUID (Read Only)</label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-gray-50 text-gray-400 cursor-not-allowed" 
            value={form.project_uuid} 
            readOnly 
          />
        </div>
      </div>

      <div className="pt-4 space-y-4">
        <p className="text-[13px] font-medium text-[#11181C]">Project Files & Documents</p>
        <p className="text-[11px] text-gray-400 italic">File upload integration coming soon...</p>
        <button className="flex w-full items-center justify-center gap-2 h-[45px] rounded-lg border border-[#DFE4EA] text-[14px] font-medium text-[#1E293B] hover:bg-gray-50">
          <Plus size={16}/> Add Document
        </button>
      </div>
    </div>
  );
}