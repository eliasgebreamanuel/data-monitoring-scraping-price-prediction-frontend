'use client';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export default function StatusTracker() {
  const steps = [
    { num: 1, label: 'Upload', active: true },
    { num: 2, label: 'QA', active: true },
    { num: 3, label: 'QTO', active: false },
    { num: 4, label: 'BOQ', active: false },
    { num: 5, label: 'Ready', active: false },
  ];

  return (
    <div className="w-full bg-white rounded-xl border border-[#DFE4EA] p-8 mb-8">
      {/* Top Info and Circular Progress */}
      <div className="flex justify-between items-start mb-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="text-[20px] font-medium text-[#1E293B]">Lumiere Office Building</h2>
            <span className="px-3 py-1 bg-[#F7F5FD] border border-[#DFE4EA] text-[#2D68F8] text-[9px] font-medium rounded-sm">PRJ - 2024-056 G</span>
          </div>
          <div className="flex items-center gap-6 text-[#637381] text-[11px]">
            <span className="flex items-center gap-2"><MapPin size={14} /> Addis Ababa, Ethiopia</span>
            <span className="flex items-center gap-2"><Calendar size={14} /> Last Updated: May 20, 2025</span>
          </div>
        </div>

        {/* Circular Progress Mockup */}
        <div className="flex items-center gap-4 p-3 border border-[#DFE4EA] rounded-xl">
           <div className="text-center">
              <p className="text-[12px] text-[#637381]">Overall Status</p>
              <span className="text-[7px] text-[#1A8245] bg-[#DAF8E6] px-2 py-0.5 rounded-full font-bold uppercase">On Track</span>
           </div>
           <div className="relative w-[57px] h-[57px] border-[5px] border-[#DFE4EA] rounded-full flex items-center justify-center">
              <div className="absolute inset-0 border-[5px] border-[#1E293B] rounded-full border-t-transparent border-l-transparent"></div>
              <span className="text-[11px] font-bold">60%</span>
           </div>
        </div>
      </div>

      {/* Steps Line */}
      <div className="relative flex justify-between max-w-[900px] mx-auto px-10">
        <div className="absolute top-5 left-10 right-10 h-[2px] bg-[#DFE4EA] -z-0" />
        <div className="absolute top-5 left-10 w-[25%] h-[2px] bg-[#1E293B] -z-0" />
        
        {steps.map((s) => (
          <div key={s.num} className="z-10 flex flex-col items-center gap-2">
            <div className={`w-[42px] h-[42px] rounded-full flex items-center justify-center font-bold border-2 ${s.active ? 'bg-[#0BAC59] border-[#0BAC59] text-white' : 'bg-[#F9FAFB] border-[#DFE4EA] text-[#11181C]'}`}>
              {s.num}
            </div>
            <span className="text-[13px] font-medium text-[#11181C]">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}