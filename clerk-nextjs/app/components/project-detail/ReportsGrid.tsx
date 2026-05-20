'use client';
import { Download, RefreshCcw } from 'lucide-react';

const PDFFileIcon = () => (
  <div className="relative w-[18px] h-[22px]">
    <svg viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <path d="M0 2C0 0.895431 0.895431 0 2 0H10L16 6V18C16 19.1046 15.1046 20 14 20H2C0.895431 20 0 19.1046 0 18V2Z" fill="#0B2D72"/>
      <path d="M10 0V4C10 5.10457 10.8954 6 12 6H16L10 0Z" fill="white" fillOpacity="0.3"/>
      <text x="3" y="16" fill="white" fontSize="5" fontWeight="bold" fontFamily="sans-serif">PDF</text>
    </svg>
  </div>
);

const ReportCard = ({ title, size = "43.2 MB" }: { title: string, size?: string }) => (
  <div className="flex items-center justify-between border border-[#F2F2F2] px-4 h-[69px] rounded-[8px] bg-white">
    <div className="flex items-center gap-3">
      <div className="w-[44.2px] h-[44.2px] bg-[#F4F4F5] rounded-[14.7px] flex items-center justify-center">
        <PDFFileIcon />
      </div>
      
      <div className="flex flex-col">
        <p className="text-[14px] font-medium text-black leading-tight">{title}</p>
        <p className="text-[12px] font-normal text-[#8F8F8F]">PDF file . {size}</p>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <button className="w-[30px] h-[30px] flex items-center justify-center bg-[#F4F4F5] rounded-[6px] text-[#0B2D72] hover:bg-gray-200 transition">
        <Download size={14} strokeWidth={2.5} />
      </button>
      <button className="w-[30px] h-[30px] flex items-center justify-center bg-[#F4F4F5] rounded-[6px] text-[#0B2D72] hover:bg-gray-200 transition">
        <RefreshCcw size={14} strokeWidth={2.5} />
      </button>
    </div>
  </div>
);

export default function ReportsGrid() {
  return (
    <div className="space-y-10" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="space-y-5">
        <h3 className="text-[18px] font-bold text-black">BIM Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ReportCard title="QA report" />
          <ReportCard title="QTO report" />
          <ReportCard title="BOQ report" />
        </div>
      </div>

      <div className="space-y-5">
        <h3 className="text-[18px] font-bold text-black">Interior Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ReportCard title="Interior Data Pack" />
          <ReportCard title="Pricing report" />
        </div>
      </div>

      <div className="space-y-5">
        <h3 className="text-[18px] font-bold text-black">Consolidation Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ReportCard title="Interior Data Pack" />
        </div>
      </div>
    </div>
  );
}