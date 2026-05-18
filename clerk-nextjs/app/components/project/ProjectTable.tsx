'use client';
import { MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  { id: 1, name: 'Residential', desc: 'Modern Office Interior Renovation', status: 'Active', date: 'Dec 22, 2025' },
  { id: 2, name: 'Elevate Build', desc: 'Interior Design and Construction Development', status: 'Warning', date: 'Dec 25, 2025' },
  { id: 3, name: 'Ivory Studio', desc: 'Modern Office Interior Renovation', status: 'Danger', date: 'Mar 14, 2026' },
  { id: 4, name: 'Brick & Beam', desc: 'Full-Service Interior Architecture', status: 'Active', date: 'Mar 14, 2026' },
  { id: 5, name: 'Residential', desc: 'Interior Design and Construction Development', status: 'Danger', date: 'Dec 25, 2025' },
];

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-[#DAF8E6] text-[#1A8245]';
    case 'Warning': return 'bg-[#FFFBEB] text-[#D97706]';
    case 'Danger': return 'bg-[#FEEBEB] text-[#F23030]';
    default: return 'bg-gray-100 text-gray-600';
  }
};

export default function ProjectTable() {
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
          <div key={item.id} className="flex items-center px-8 py-5 border-b border-[#EEEEEE] hover:bg-slate-50 transition">
            <div className="w-[50%] flex flex-col">
              <span className="font-['Roboto'] text-[14px] text-[#11181C]">{item.name}</span>
              <span className="font-['Inter'] text-[14px] text-[#637381]">{item.desc}</span>
            </div>
            <div className="w-[15%]">
              <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${getStatusStyles(item.status)}`}>
                {item.status}
              </span>
            </div>
            <div className="w-[25%] font-['Inter'] text-[14px] text-[#637381]">{item.date}</div>
            <div className="w-[10%] text-right text-[#637381]">
              <button className="p-2 hover:bg-gray-200 rounded-full transition"><MoreVertical size={18} /></button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end p-6 gap-2">
        <button className="p-2 border border-gray-200 rounded hover:bg-gray-50"><ChevronLeft size={16} /></button>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] text-[#637381]">1</button>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] bg-[#1E293B] text-white rounded">2</button>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] text-[#637381]">3</button>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] text-[#637381]">4</button>
        <span className="text-gray-400">...</span>
        <button className="w-8 h-8 flex items-center justify-center text-[14px] text-[#637381]">12</button>
        <button className="p-2 border border-gray-200 rounded bg-[#F3F4F6]"><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}