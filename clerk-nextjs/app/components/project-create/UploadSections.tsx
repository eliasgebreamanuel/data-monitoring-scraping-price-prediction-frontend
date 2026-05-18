'use client';
import { CloudUpload } from 'lucide-react';

export default function UploadSections() {
  return (
    <div className="space-y-8">
      {/* Section A: BIM Upload */}
      <div className="space-y-2">
        <p className="text-[13px] font-medium text-[#11181C]">Section A BIM Upload <span className="text-red-500">*</span></p>
        <div className="w-full h-[105px] border-2 border-dashed border-[#DBDBDB] rounded-xl flex flex-col items-center justify-center bg-white hover:bg-gray-50 transition cursor-pointer">
          <div className="w-9 h-9 bg-[#E6F5FF] rounded-full flex items-center justify-center text-[#1E293B] mb-2">
            <CloudUpload size={20} />
          </div>
          <p className="text-[13px] font-medium text-[#637381]">
            Drop your files here or <span className="text-[#2D68F8]">Click to upload</span>
          </p>
          <p className="text-[11px] text-[#8899A8]">IFC file upload (2x3 CV 2.0)</p>
        </div>
      </div>

      {/* Section B: Coohom */}
      <div className="space-y-2">
        <p className="text-[13px] font-medium text-[#11181C]">Section B Coohom <span className="text-red-500">*</span></p>
        <input 
          className="h-[45px] w-full border border-[#DFE4EA] rounded-lg px-4 text-[13px] outline-none"
          placeholder="Project ID or URL"
        />
      </div>
    </div>
  );
}