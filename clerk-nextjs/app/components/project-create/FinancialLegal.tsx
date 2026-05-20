// 'use client';
// import { ChevronDown, CloudUpload, Plus } from 'lucide-react';

// export default function FinancialLegal({ form, updateForm }: any) {
//   if (!form) return null;

//   const hMin = parseFloat(form.hard_costs_min) || 0;
//   const hMax = parseFloat(form.hard_costs_max) || 0;
//   const sMin = parseFloat(form.soft_costs_min) || 0;
//   const sMax = parseFloat(form.soft_costs_max) || 0;
//   const totalAvg = (hMin + hMax + sMin + sMax) / 2;

//   return (
//     <div className="space-y-8">
//       <h2 className="text-[14px] font-bold text-[#1E293B]">Financial and Legal *</h2>

//       <div className="grid grid-cols-2 gap-6">
//         <div className="space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">Hard Cost</label>
//           <div className="flex items-center gap-2">
//             <input 
//               type="number" 
//               className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px]" 
//               placeholder="Min" 
//               value={form.hard_costs_min} 
//               onChange={(e) => updateForm({ hard_costs_min: e.target.value })} 
//             />
//             <span className="text-slate-400">-</span>
//             <input 
//               type="number" 
//               className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px]" 
//               placeholder="Max" 
//               value={form.hard_costs_max} 
//               onChange={(e) => updateForm({ hard_costs_max: e.target.value })} 
//             />
//           </div>
//         </div>

//         <div className="space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">Soft Cost</label>
//           <div className="flex items-center gap-2">
//             <input 
//               type="number" 
//               className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px]" 
//               placeholder="Min" 
//               value={form.soft_costs_min} 
//               onChange={(e) => updateForm({ soft_costs_min: e.target.value })} 
//             />
//             <span className="text-slate-400">-</span>
//             <input 
//               type="number" 
//               className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px]" 
//               placeholder="Max" 
//               value={form.soft_costs_max} 
//               onChange={(e) => updateForm({ soft_costs_max: e.target.value })} 
//             />
//           </div>
//         </div>
//       </div>

//       <div className="flex items-center border border-[#DBDBDB] rounded-[13px] bg-white h-[130px] overflow-hidden shadow-sm">
//         <div className="bg-[#F4F4F5] h-full flex flex-col justify-center px-6 border-r border-[#DBDBDB] flex-1">
//           <span className="text-[14px] font-medium text-[#11181C]">Total (Avg. Calculated)</span>
//           <span className="text-[18px] font-bold text-[#11181C]">{totalAvg.toLocaleString()} $</span>
//         </div>
//         <div className="flex-[1.5] flex items-center justify-around px-4">
//           <div className="space-y-1">
//             <div className="flex items-center gap-2 text-[12px] text-slate-700">
//               <span className="w-2 h-2 rounded-full bg-[#0BAC59] inline-block"/> Hard Costs: {((hMin+hMax)/2).toLocaleString()} $
//             </div>
//             <div className="flex items-center gap-2 text-[12px] text-slate-700">
//               <span className="w-2 h-2 rounded-full bg-[#1E293B] inline-block"/> Soft Costs: {((sMin+sMax)/2).toLocaleString()} $
//             </div>
//           </div>
//           <div className="w-20 h-20">
//              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
//                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#0BAC59" strokeWidth="3.5" strokeDasharray="60 40" />
//                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#1E293B" strokeWidth="3.5" strokeDasharray="40 100" strokeDashoffset="-60" />
//              </svg>
//           </div>
//         </div>
//       </div>

//       <div className="space-y-4">
//         <div className="space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">Permit Type *</label>
//           <div className="relative">
//             <select 
//               className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] appearance-none bg-white"
//               value={form.permit_type}
//               onChange={(e) => updateForm({ permit_type: e.target.value })}
//             >
//               <option value="Building Permits">Building Permits</option>
//               <option value="Zoning Permits">Zoning Permits</option>
//               <option value="Environmental Permits">Environmental Permits</option>
//             </select>
//             <ChevronDown className="absolute right-4 top-3 text-slate-400 pointer-events-none" size={18} />
//           </div>
//         </div>

//         <div className="space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">ID *</label>
//           <input 
//             className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px]" 
//             placeholder="Placeholder"
//             value={form.permit_id}
//             onChange={(e) => updateForm({ permit_id: e.target.value })}
//           />
//         </div>

//         <div className="space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">PDF Upload *</label>
//           <div className="w-full h-[120px] border border-dashed border-[#DBDBDB] rounded-lg flex flex-col items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition">
//             <CloudUpload className="text-[#1E293B] mb-2" size={24} />
//             <p className="text-[13px] text-[#637381]">Drop your files here or <span className="text-blue-600 font-medium">Click to upload</span></p>
//           </div>
//         </div>
//       </div>
//       <button type="button" className="flex items-center gap-2 px-4 py-2 border border-[#DFE4EA] rounded-lg text-[15px] font-medium bg-white hover:bg-slate-50 transition"><Plus size={18} /> Add More</button>
//     </div>
//   );
// }
'use client';
import { ChevronDown, CloudUpload, FileCheck } from 'lucide-react';
import { useRef } from 'react';

export default function FinancialLegal({ form, updateForm }: any) {
  const pdfRef = useRef<HTMLInputElement>(null);
  if (!form) return null;

  const hMin = parseFloat(form.hard_costs_min) || 0;
  const hMax = parseFloat(form.hard_costs_max) || 0;
  const sMin = parseFloat(form.soft_costs_min) || 0;
  const sMax = parseFloat(form.soft_costs_max) || 0;
  const total = (hMin + hMax + sMin + sMax) / 2;

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) updateForm({ permit_pdf_name: file.name, permit_pdf_file: file });
  };

  return (
    <div className="space-y-8">
      <h2 className="text-[14px] font-bold text-[#1E293B]">Financial and Legal *</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Hard Cost</label>
          <div className="flex items-center gap-2">
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.hard_costs_min} onChange={(e)=>updateForm({hard_costs_min: e.target.value})} />
            <span>-</span>
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.hard_costs_max} onChange={(e)=>updateForm({hard_costs_max: e.target.value})} />
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">Soft Cost</label>
          <div className="flex items-center gap-2">
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.soft_costs_min} onChange={(e)=>updateForm({soft_costs_min: e.target.value})} />
            <span>-</span>
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.soft_costs_max} onChange={(e)=>updateForm({soft_costs_max: e.target.value})} />
          </div>
        </div>
      </div>

      <div className="flex items-center border border-[#DBDBDB] rounded-[13px] bg-white h-[130px] overflow-hidden shadow-sm">
        <div className="bg-[#F4F4F5] h-full flex flex-col justify-center px-6 border-r border-[#DBDBDB] flex-1">
          <span className="text-[14px] font-medium text-[#11181C]">Total (Calculated)</span>
          <span className="text-[18px] font-bold text-[#11181C]">{total.toLocaleString()} $</span>
        </div>
        <div className="flex-[1.5] flex items-center justify-around px-4">
           <div className="space-y-1 text-[12px]">
              {/* FIXED: Changed <p> to <div> to prevent hydration error */}
              <div className="flex items-center gap-2 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-[#0BAC59]"/> Hard: {((hMin+hMax)/2).toLocaleString()} $
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <div className="w-2 h-2 rounded-full bg-[#1E293B]"/> Soft: {((sMin+sMax)/2).toLocaleString()} $
              </div>
           </div>
           <div className="w-20 h-20">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#0BAC59" strokeWidth="3.5" strokeDasharray="60 40" />
                <circle cx="18" cy="18" r="15.9" fill="transparent" stroke="#1E293B" strokeWidth="3.5" strokeDasharray="40 100" strokeDashoffset="-60" />
              </svg>
           </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5"><label className="text-[14px] font-medium text-[#11181C]">Permit Type *</label>
          <div className="relative">
            <select className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] appearance-none bg-white" value={form.permit_type} onChange={(e)=>updateForm({permit_type: e.target.value})}>
              <option value="Building Permits">Building Permits</option>
              <option value="Zoning Permits">Zoning Permits</option>
              <option value="Environmental Permits">Environmental Permits</option>
            </select>
            <ChevronDown className="absolute right-4 top-3 text-slate-400" size={18}/>
          </div>
        </div>
        <div className="space-y-1.5"><label className="text-[14px] font-medium text-[#11181C]">ID *</label>
          <input className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] bg-white" placeholder="e.g. BP-001" value={form.permit_id} onChange={(e)=>updateForm({permit_id: e.target.value})} />
        </div>
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">PDF Upload *</label>
          <input type="file" ref={pdfRef} className="hidden" accept=".pdf" onChange={handleSelect} />
          <div onClick={()=>pdfRef.current?.click()} className="w-full h-[120px] border border-dashed border-[#DBDBDB] rounded-lg flex flex-col items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition">
            {form.permit_pdf_name ? <FileCheck className="text-green-600 mb-1" size={24}/> : <CloudUpload className="text-[#1E293B] mb-1" size={24}/>}
            <p className="text-[13px] text-[#637381] px-4 text-center">{form.permit_pdf_name || "Click to select Permit PDF"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
