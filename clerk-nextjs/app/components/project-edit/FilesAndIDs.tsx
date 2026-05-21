

'use client';
import { Plus, Trash2 } from 'lucide-react';

export default function FilesAndIDs({ form, updateForm }: any) {
  const permitNumbers = Array.isArray(form?.permit_numbers) ? form.permit_numbers : [];
  const contractTypeValue = form?.contract_type ?? form?.contract_types ?? 'Lump Sum';

  const updatePermit = (index: number, updates: any) => {
    const updated = permitNumbers.map((permit: any, i: number) =>
      i === index ? { ...permit, ...updates } : permit
    );
    updateForm({ permit_numbers: updated });
  };

  const addPermit = () => {
    updateForm({
      permit_numbers: [...permitNumbers, { permit_type: 'Building Permits', id: '', pdf_name: '' }],
    });
  };

  const removePermit = (index: number) => {
    if (permitNumbers.length <= 1) return;
    updateForm({
      permit_numbers: permitNumbers.filter((_: any, i: number) => i !== index),
    });
  };

  return (
    <div className="w-[530px] space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Contract Type <span className="text-red-500">*</span></label>
          <select 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white"
            value={contractTypeValue}
            onChange={(e) => updateForm({ contract_type: e.target.value, contract_types: e.target.value })}
          >
            <option value="Lump Sum">Lump Sum</option>
            <option value="Fixed Price">Fixed Price</option>
            <option value="Cost Plus">Cost Plus</option>
          </select>
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-[13px] font-medium text-[#11181C]">Permit Numbers <span className="text-red-500">*</span></label>
          {permitNumbers.map((permit: any, index: number) => (
            <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
              <select
                className="h-[45px] rounded-lg border border-[#DFE4EA] px-3 text-[13px] bg-white"
                value={permit?.permit_type ?? 'Building Permits'}
                onChange={(e) => updatePermit(index, { permit_type: e.target.value })}
              >
                <option value="Building Permits">Building Permits</option>
                <option value="Zoning Permits">Zoning Permits</option>
                <option value="Environmental Permits">Environmental Permits</option>
              </select>
              <input
                className="h-[45px] rounded-lg border border-[#DFE4EA] px-3 text-[13px]"
                value={permit?.id ?? ''}
                onChange={(e) => updatePermit(index, { id: e.target.value })}
                placeholder="Permit ID"
              />
              <button
                type="button"
                onClick={() => removePermit(index)}
                className="h-[45px] w-[45px] rounded-lg border border-[#DFE4EA] flex items-center justify-center text-red-500 disabled:opacity-40"
                disabled={permitNumbers.length <= 1}
                aria-label={`Remove permit ${index + 1}`}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addPermit}
            className="h-[42px] rounded-lg border border-[#1E293B] text-[#1E293B] text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-slate-50"
          >
            <Plus size={14} /> Add Permit
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">System UUID (Read Only)</label>
          <input 
            className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-gray-50 text-gray-400 cursor-not-allowed" 
            value={form?.project_uuid ?? ''} 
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
