'use client';
import { Download, Trash2, Plus, FileText } from 'lucide-react';

const FileRow = ({ name, type }: { name: string, type: string }) => (
  <div className="flex items-center justify-between border border-[#DFE4EA] p-3 rounded-lg bg-white mb-2">
    <div className="flex items-center gap-4">
      <div className="w-[44px] h-[44px] bg-[#F4F4F5] rounded-xl flex items-center justify-center text-[#1E293B]"><FileText size={18}/></div>
      <div>
        <p className="text-[13px] font-medium text-[#1E293B]">{name}</p>
        <p className="text-[10px] text-[#8899A8] uppercase">{type} file . 43.2 MB . uploaded May 8, 2025</p>
      </div>
    </div>
    <div className="flex gap-2">
      <button className="p-2 border border-[#DFE4EA] rounded-lg bg-gray-50 text-[#1E293B] hover:bg-gray-100"><Download size={14}/></button>
      <button className="p-2 border border-[#DFE4EA] rounded-lg bg-gray-50 text-[#1E293B] hover:bg-red-50 hover:text-red-500"><Trash2 size={14}/></button>
    </div>
  </div>
);

export default function FilesAndIDs() {
  return (
    <div className="w-[530px] space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Contract Type <span className="text-red-500">*</span></label>
          <select className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white"><option>Hard Contract</option></select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">Permit Type <span className="text-red-500">*</span></label>
          <select className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px] bg-white"><option>Building Permit</option></select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#11181C]">ID <span className="text-red-500">*</span></label>
          <input className="h-[45px] rounded-lg border border-[#DFE4EA] px-4 text-[13px]" defaultValue="PRJ - 2024-056 G" />
        </div>
      </div>

      <div className="pt-4 space-y-4">
        <p className="text-[13px] font-medium text-[#11181C]">Project Files & Documents</p>
        <div>
          <label className="text-[12px] text-[#637381] mb-2 block">BIM Model <span className="text-red-500">*</span></label>
          <FileRow name="Lumiere_Office_Building" type="IFC" />
        </div>
        <div>
          <label className="text-[12px] text-[#637381] mb-2 block">PDF Upload <span className="text-red-500">*</span></label>
          <FileRow name="Lumiere_Interior_Design.pdf" type="PDF" />
          <FileRow name="Lumiere_construction.pdf" type="PDF" />
        </div>
        <button className="flex w-full items-center justify-center gap-2 h-[45px] rounded-lg border border-[#DFE4EA] text-[14px] font-medium text-[#1E293B] hover:bg-gray-50">
          <Plus size={16}/> Add More
        </button>
      </div>
    </div>
  );
}