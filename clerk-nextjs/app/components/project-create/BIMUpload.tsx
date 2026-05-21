
'use client';
import { CloudUpload, FileCheck } from 'lucide-react';
import { useRef } from 'react';

export default function BIMUpload({ form, updateForm }: any) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) updateForm({ bim_file_name: file.name, bim_file: file });
  };

  return (
    <div className="space-y-3">
      <label className="text-[14px] font-medium text-[#11181C]">Section A BIM Upload *</label>
      <input type="file" ref={fileRef} className="hidden" accept=".ifc" onChange={handleSelect} />
      <div 
        onClick={() => fileRef.current?.click()}
        className="w-full h-[147px] border border-dashed border-[#DBDBDB] rounded-[12px] flex flex-col items-center justify-center bg-white hover:bg-slate-50 transition cursor-pointer"
      >
        <div className="w-10 h-10 bg-[#E6F5FF] rounded-full flex items-center justify-center text-[#1E293B] mb-3">
          {form.bim_file_name ? <FileCheck className="text-green-600" size={22}/> : <CloudUpload size={22} />}
        </div>
        <p className="text-[14px] font-medium text-[#637381]">
          {form.bim_file_name ? form.bim_file_name : "Drop your files here or Click to upload"}
        </p>
        <p className="text-[12px] text-[#8899A8] mt-1">IFC file upload (2x3 CV 2.0)</p>
      </div>
    </div>
  );
}
