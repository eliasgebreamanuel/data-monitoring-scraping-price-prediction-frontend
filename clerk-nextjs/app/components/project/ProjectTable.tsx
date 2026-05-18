
'use client';
import { MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const getStatusStyles = (status: string) => {
  const s = status?.toLowerCase() || 'active';
  switch (s) {
    case 'active': return 'bg-[#DAF8E6] text-[#1A8245]';
    case 'warning': return 'bg-[#FFFBEB] text-[#D97706]';
    case 'danger': return 'bg-[#FEEBEB] text-[#F23030]';
    default: return 'bg-gray-100 text-gray-600';
  }
};

export default function ProjectTable({ projects }: { projects: any[] }) {
  return (
    <div className="w-full bg-white rounded-[10px] shadow-[0px_3px_8px_rgba(0,0,0,0.08)] overflow-hidden">
      {/* Table Header */}
      <div className="flex w-full bg-[#DFE4EA] px-8 py-4">
        <div className="w-[50%] font-['Inter'] text-[14px] font-medium text-[#11181C]">Project Name</div>
        <div className="w-[15%] font-['Inter'] text-[14px] font-medium text-[#11181C]">Status</div>
        <div className="w-[25%] font-['Inter'] text-[14px] font-medium text-[#11181C]">Updated</div>
        <div className="w-[10%] font-['Inter'] text-[14px] font-medium text-[#11181C] text-right">Action</div>
      </div>

      {/* Table Body */}
      <div className="flex flex-col">
        {projects.map((item) => (
          <div key={item.project_uuid} className="flex items-center px-8 py-5 border-b border-[#EEEEEE] hover:bg-slate-50 transition">
            <div className="w-[50%] flex flex-col">
              <span className="font-['Roboto'] text-[14px] font-semibold text-[#11181C]">
                {item.project_name}
              </span>
              <span className="font-['Inter'] text-[14px] text-[#637381] line-clamp-1">
                {item.address || 'No description provided'}
              </span>
            </div>
            <div className="w-[15%]">
              <span className={`px-3 py-1 rounded-full text-[12px] font-medium uppercase ${getStatusStyles(item.project_status)}`}>
                {item.project_status || 'Active'}
              </span>
            </div>
            <div className="w-[25%] font-['Inter'] text-[14px] text-[#637381]">
              {new Date(item.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
            <div className="w-[10%] text-right text-[#637381]">
              <Link href={`/projects/${item.project_uuid}`}>
                <button className="p-2 hover:bg-gray-200 rounded-full transition">
                  <MoreVertical size={18} />
                </button>
              </Link>
            </div>
          </div>
        ))}
        
        {projects.length === 0 && (
          <div className="p-20 text-center text-slate-500 font-medium">
            No projects found.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end p-6 gap-2">
        <button className="p-2 border border-gray-200 rounded hover:bg-gray-50"><ChevronLeft size={16} /></button>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] bg-[#1E293B] text-white rounded">1</button>
        <button className="p-2 border border-gray-200 rounded bg-[#F3F4F6]"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}