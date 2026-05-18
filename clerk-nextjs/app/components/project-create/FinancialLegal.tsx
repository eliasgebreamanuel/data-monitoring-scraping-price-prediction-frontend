
'use client';
import { CloudUpload } from 'lucide-react';

export default function FinancialLegal({ form, updateForm }: { form: any; updateForm: any }) {
  if (!form) return null;
  const total = (parseFloat(form.hard_costs) || 0) + (parseFloat(form.soft_costs) || 0);

  return (
    <div className="w-[530px] space-y-6">
      <p className="text-[13px] font-medium text-[#11181C]">Section D Financial and Legal <span className="text-red-500">*</span></p>
      
      <div className="flex gap-4">
        <div className="flex-1 relative">
           <input 
             type="number"
             className="h-[45px] w-full border border-[#DFE4EA] rounded-lg px-4 text-[13px]" 
             placeholder="Hard Costs" 
             value={form.hard_costs}
             onChange={(e) => updateForm({ hard_costs: e.target.value })}
           />
           <span className="absolute right-4 top-3 text-[#1E293B] font-bold">$</span>
        </div>
        <div className="flex-1 relative">
           <input 
             type="number"
             className="h-[45px] w-full border border-[#DFE4EA] rounded-lg px-4 text-[13px]" 
             placeholder="Soft Costs" 
             value={form.soft_costs}
             onChange={(e) => updateForm({ soft_costs: e.target.value })}
           />
           <span className="absolute right-4 top-3 text-[#1E293B] font-bold">$</span>
        </div>
      </div>

      <div className="flex items-center justify-between border border-[#DBDBDB] rounded-xl p-4 bg-white">
        <div className="space-y-1">
          <p className="text-[14px] font-medium text-[#11181C]">Total (Calculated)</p>
          <p className="text-[20px] font-bold text-[#11181C]">{total.toLocaleString()} {form.currency}</p>
        </div>
      </div>

      <div className="space-y-4 pt-4">
         <div className="flex flex-col gap-1.5">
           <label className="text-[13px] font-medium text-[#11181C]">Contract Type <span className="text-red-500">*</span></label>
           <select 
             className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white"
             value={form.contract_type}
             onChange={(e) => updateForm({ contract_type: e.target.value })}
           >
             <option value="Lump Sum">Lump Sum</option>
             <option value="Cost Plus">Cost Plus</option>
           </select>
         </div>
      </div>
    </div>
  );
}