'use client';
import { Download, FileText } from 'lucide-react';

const ReportCard = ({ title }: { title: string }) => (
  <div className="flex items-center justify-between border border-[#DFE4EA] p-4 rounded-lg bg-white">
    <div className="flex items-center gap-4">
      <div className="w-[44px] h-[44px] bg-[#F4F4F5] rounded-xl flex items-center justify-center text-[#1E293B]">
        <FileText size={20} />
      </div>
      <div>
        <p className="text-[14px] font-medium text-[#1E293B]">{title}</p>
        <p className="text-[12px] text-[#8899A8]">Automated Summary</p>
      </div>
    </div>
    <button className="p-2 border border-[#DFE4EA] rounded-lg hover:bg-slate-50 transition"><Download size={16} /></button>
  </div>
);

export default function ReportsGrid() {
  return (
    <div className="mt-12 space-y-10">
      <div>
        <div className="flex justify-between items-center mb-6">
          <div className="space-y-1">
             <h3 className="text-[22px] font-bold text-[#333B69]">Reports and Downloads</h3>
             <p className="text-[#718EBF] text-[16px]">Download the latest generated reports</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-[#1E293B] rounded-lg font-medium hover:bg-slate-50 transition">
             <Download size={16}/> Download All
          </button>
        </div>
        
        <p className="font-bold text-[#333B69] mb-4">BIM Model</p>
        <div className="grid grid-cols-3 gap-6">
          <ReportCard title="QA report" />
          <ReportCard title="QTO report" />
          <ReportCard title="BOQ report" />
        </div>
      </div>

      <div>
        <p className="font-bold text-[#333B69] mb-4">Interior Reports</p>
        <div className="grid grid-cols-3 gap-6">
          <ReportCard title="Interior Data Pack" />
          <ReportCard title="Pricing report" />
          <ReportCard title="Consolidation Report" />
        </div>
      </div>
    </div>
  );
}