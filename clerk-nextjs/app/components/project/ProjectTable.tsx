'use client';
import { 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight 
} from 'lucide-react';
import Link from 'next/link';

const getStatusStyles = (status: string) => {
  const s = status?.toLowerCase() || 'active';
  switch (s) {
    case 'active':
    case 'success': 
      return 'bg-[#DAF8E6] text-[#22C55E]';
    case 'warning': 
      return 'bg-[#FFFBEB] text-[#D97706]';
    case 'danger': 
      return 'bg-[#FEEBEB] text-[#F23030]';
    case 'info':
      return 'bg-[#D0F0FD] text-[#0B76B7]';
    default: 
      return 'bg-gray-100 text-gray-600';
  }
};

export default function ProjectTable({ projects }: { projects: any[] }) {
  return (
    <div 
      className="w-full bg-white rounded-[10px] shadow-[0px_3px_8px_rgba(0,0,0,0.08)] overflow-hidden"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex w-full bg-[#DFE4EA] px-[45px] h-[60px] items-center rounded-t-[10px]">
        <div className="w-[45%] text-[14px] font-medium text-black uppercase tracking-wider">Project Name</div>
        <div className="w-[20%] text-[14px] font-medium text-black uppercase tracking-wider text-center">Status</div>
        <div className="w-[25%] text-[14px] font-medium text-black uppercase tracking-wider">Updated</div>
        <div className="w-[10%] text-[14px] font-medium text-black uppercase tracking-wider text-right">Action</div>
      </div>

      <div className="flex flex-col">
        {projects.map((item) => (
          <div 
            key={item.project_uuid} 
            className="flex items-center px-[45px] h-[80px] border-b border-[#EEEEEE] bg-white transition hover:bg-slate-50"
          >
            <div className="w-[45%] flex flex-col justify-center">
              <span className="text-[14px] font-semibold text-black truncate">
                {item.project_name}
              </span>
              <span className="text-[12px] font-normal text-[#8F8F8F] truncate">
                {item.scope_of_work || 'No description provided'}
              </span>
            </div>

            <div className="w-[20%] flex justify-center">
              <span className={`px-[10px] py-[3px] rounded-[30px] text-[14px] font-normal capitalize ${getStatusStyles(item.project_status)}`}>
                {item.project_status || 'Success'}
              </span>
            </div>

            <div className="w-[25%] text-[14px] font-normal text-[#8F8F8F]">
               {new Date(item.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>

            <div className="w-[10%] flex justify-end items-center">
               <Link href={`/projects/${item.project_uuid}`}>
                <button className="p-2 hover:bg-gray-100 rounded-full text-[#8F8F8F] transition">
                  <MoreVertical size={20} className="rotate-90 md:rotate-0" />
                </button>
              </Link>
            </div>
          </div>
        ))}
        
        {projects.length === 0 && (
          <div className="h-[200px] flex items-center justify-center text-[#8F8F8F] font-medium">
            No projects found.
          </div>
        )}
      </div>

      {/* Page Footer / Pagination */}
      <div className="flex items-center justify-between px-[20px] h-[70px] bg-white border-t border-[#EEEEEE] shadow-[0px_-2px_24px_rgba(0,0,0,0.04)]">
        
        <div className="hidden md:block text-[16px] text-[#8F8F8F]">
          Showing <span className="font-extrabold text-black">1-10</span> of <span className="font-extrabold text-black">{projects.length}</span>
        </div>

        {/* Pagination Controls - Circular buttons per design */}
        <div className="flex items-center gap-[12px] mx-auto md:mx-0">
          <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50">
            <ChevronsLeft size={16} />
          </button>
          
          <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50">
            <ChevronLeft size={18} />
          </button>

          <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#0B2D72] text-white text-[14px] font-extrabold">
            1
          </button>

          <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50">
            <ChevronRight size={18} />
          </button>

          <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50">
            <ChevronsRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}