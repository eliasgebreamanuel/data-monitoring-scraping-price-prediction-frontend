'use client';
import { MapPin, Calendar } from 'lucide-react';

export default function StatusTracker({ project }: { project: any }) {
  const formatDate = (dateStr: string) => 
    new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="w-full bg-white rounded-xl border border-[#DFE4EA] p-8 mb-8">
      <div className="flex justify-between items-start mb-12">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <h2 className="text-[20px] font-medium text-[#1E293B]">{project.project_name}</h2>
            <span className="px-3 py-1 bg-[#F7F5FD] border border-[#DFE4EA] text-[#2D68F8] text-[9px] font-medium rounded-sm uppercase">
              ID: {project.project_uuid.split('-')[0]}
            </span>
          </div>
          <div className="flex items-center gap-6 text-[#637381] text-[11px]">
            <span className="flex items-center gap-2"><MapPin size={14} /> {project.site_address}</span>
          </div>
          <div className="flex items-center gap-6 text-[#637381] text-[11px]">
            <span className="flex items-center gap-2"><Calendar size={14} /> Last Updated: {formatDate(project.updated_at)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 border border-[#DFE4EA] rounded-xl">
           <div className="text-center">
              <p className="text-[12px] text-[#637381]">Overall Status</p>
              <span className="text-[7px] text-[#1A8245] bg-[#DAF8E6] px-2 py-0.5 rounded-full font-bold uppercase">
                {project.project_status}
              </span>
           </div>
           <div className="relative w-[57px] h-[57px] border-[5px] border-[#DFE4EA] rounded-full flex items-center justify-center">
              <div className="absolute inset-0 border-[5px] border-[#1E293B] rounded-full border-t-transparent border-l-transparent"></div>
              <span className="text-[11px] font-bold">60%</span>
           </div>
        </div>
      </div>

      <div className="relative flex justify-between max-w-[900px] mx-auto px-10">
        <div className="absolute top-5 left-10 right-10 h-[2px] bg-[#DFE4EA] -z-0" />
        <div className="z-10 flex flex-col items-center gap-2">
            <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center font-bold border-2 bg-[#0BAC59] border-[#0BAC59] text-white">1</div>
            <span className="text-[13px] font-medium text-[#11181C]">Setup</span>
        </div>
        <div className="z-10 flex flex-col items-center gap-2">
            <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center font-bold border-2 bg-[#F9FAFB] border-[#DFE4EA] text-[#11181C]">2</div>
            <span className="text-[13px] font-medium text-[#11181C]">Active</span>
        </div>
      </div>
    </div>
  );
}