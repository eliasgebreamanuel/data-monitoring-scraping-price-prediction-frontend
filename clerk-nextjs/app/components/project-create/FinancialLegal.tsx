'use client';
import { CloudUpload, Download, Plus, Trash2 } from 'lucide-react';

export default function FinancialLegal() {
  return (
    <div className="w-[530px] space-y-6">
      <p className="text-[13px] font-medium text-[#11181C]">Section D Financial and Legal <span className="text-red-500">*</span></p>
      
      <div className="flex gap-4">
        <div className="flex-1 relative">
           <input className="h-[45px] w-full border border-[#DFE4EA] rounded-lg px-4 text-[13px]" placeholder="Hard Costs" />
           <span className="absolute right-4 top-3 text-[#1E293B]">€</span>
        </div>
        <div className="flex-1 relative">
           <input className="h-[45px] w-full border border-[#DFE4EA] rounded-lg px-4 text-[13px]" placeholder="Soft Costs" />
           <span className="absolute right-4 top-3 text-[#1E293B]">€</span>
        </div>
      </div>

      {/* Donut Summary Card */}
      <div className="flex items-center justify-between border border-[#DBDBDB] rounded-xl p-4 bg-white">
        <div className="space-y-1">
          <p className="text-[14px] font-medium text-[#11181C]">Total (Calculated)</p>
          <p className="text-[20px] font-bold text-[#11181C]">35,680 $</p>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="text-[11px] space-y-2">
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#0BAC59]"/> Hard Costs: 12,340$</div>
              <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#1E293B]"/> Soft Costs: 13,340$</div>
           </div>
           {/* Donut Graph Mock */}
           <div className="relative w-16 h-16 border-[6px] border-[#1E293B] rounded-full flex items-center justify-center">
              <div className="absolute inset-0 border-[6px] border-[#0BAC59] rounded-full border-t-transparent border-l-transparent"></div>
           </div>
        </div>
      </div>

      {/* File Upload Mock in Section D */}
      <div className="space-y-4 pt-4">
         <div className="flex flex-col gap-1.5">
           <label className="text-[13px] font-medium text-[#11181C]">Contract Type <span className="text-red-500">*</span></label>
           <select className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white text-gray-400"><option>Dropdown</option></select>
         </div>
         <label className="text-[12px] text-[#637381] block">PDF Upload <span className="text-red-500">*</span></label>
         <div className="w-full h-[100px] border border-dashed border-[#DBDBDB] rounded-xl flex flex-col items-center justify-center">
            <CloudUpload size={20} className="text-[#1E293B] mb-1"/>
            <button className="text-[13px] text-[#2D68F8] font-medium">Click to upload</button>
         </div>
      </div>
    </div>
  );
}