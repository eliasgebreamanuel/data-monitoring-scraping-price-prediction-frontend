'use client';
import { CheckCircle2, XCircle, AlertCircle, List } from 'lucide-react';

export function QAValidation() {
  const stats = [
    { label: 'Blocker', val: '1%', color: 'text-red-500', bg: 'bg-red-50', icon: <XCircle size={16}/> },
    { label: 'Major', val: '67%', color: 'text-purple-600', bg: 'bg-purple-50', icon: <div className="bg-purple-500 text-white rounded-full p-1 text-[8px] font-bold">A</div> },
    { label: 'Minor', val: '26%', color: 'text-blue-500', bg: 'bg-blue-50', icon: <List size={16}/> },
    { label: 'Warning', val: '6%', color: 'text-orange-500', bg: 'bg-orange-50', icon: <AlertCircle size={16}/> },
  ];

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#DFE4EA] p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-semibold text-[#333B69]">QA Validation</h3>
        <button className="px-6 py-1.5 border border-[#DFE4EA] text-[14px] text-[#637381] rounded-lg">View</button>
      </div>
      <div className="bg-[#FAFDFF] rounded-2xl p-4 flex items-center gap-4 border border-[#ECFAF2] mb-8">
         <CheckCircle2 className="text-[#0BAC59]" size={32} />
         <div>
            <p className="text-[20px] font-bold text-[#0BAC59]">QA Passed</p>
            <p className="text-[14px] text-[#718EBF]">No critical issues found in reports</p>
         </div>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="flex flex-col items-center gap-3">
            <div className={`w-[52px] h-[52px] rounded-2xl ${s.bg} flex items-center justify-center text-current`}>{s.icon}</div>
            <p className="text-[16px] text-[#637381] font-medium">{s.label}</p>
            <p className="text-[20px] font-extrabold text-[#1E293B]">{s.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MetadataCard() {
  const data = [
    { k: 'Client', v: 'Lumiere Construction Plc' },
    { k: 'Project Id', v: 'PRJ-2024-056' },
    { k: 'Project Type', v: 'Commercial' },
    { k: 'Location', v: 'Addis Ababa, Ethiopia' },
    { k: 'Starting Date', v: 'May 8, 2024' },
    { k: 'Last Update', v: 'Mar 20, 2026' },
  ];

  return (
    <div className="flex-1 bg-white rounded-xl border border-[#DFE4EA] p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-semibold text-[#333B69]">Project Metadata</h3>
        <button className="px-6 py-1.5 border border-[#DFE4EA] text-[14px] text-[#637381] rounded-lg">Edit</button>
      </div>
      <div className="space-y-4">
        {data.map(item => (
          <div key={item.k} className="flex border-b border-[#ECECEC] pb-2 last:border-0">
            <span className="w-1/3 text-[#1E293B]/70 font-medium text-[14px]">{item.k}</span>
            <span className="w-2/3 text-[#1E293B] font-medium text-[14px]">{item.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}