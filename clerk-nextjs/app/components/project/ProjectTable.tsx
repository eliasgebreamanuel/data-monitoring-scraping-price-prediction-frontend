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
    case 'pending':
    case 'warning': 
      return 'bg-[#FFFBEB] text-[#D97706]';
    case 'delayed':
    case 'danger': 
      return 'bg-[#FEEBEB] text-[#F23030]';
    case 'completed':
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
      {/* Table Header */}
      <div className="flex w-full bg-[#DFE4EA] px-[45px] h-[60px] items-center rounded-t-[10px]">
        <div className="w-[45%] text-[14px] font-medium text-black tracking-wider">Project Name</div>
        <div className="w-[20%] text-[14px] font-medium text-black text-center tracking-wider">Status</div>
        <div className="w-[25%] text-[14px] font-medium text-black tracking-wider text-center">Updated</div>
        <div className="w-[10%] text-[14px] font-medium text-black text-right tracking-wider">Action</div>
      </div>

      {/* Table Body */}
      <div className="flex flex-col">
        {projects.map((item) => (
          <div 
            key={item.project_uuid} 
            className="flex items-center px-[45px] h-[80px] border-b border-[#EEEEEE] bg-white transition hover:bg-slate-50"
          >
            <div className="w-[45%] flex flex-col justify-center">
              <span className="text-[15px] font-semibold text-black truncate">
                {item.project_name}
              </span>
              <span className="text-[13px] font-normal text-[#8F8F8F] truncate">
                {item.scope_of_work || 'No description provided'}
              </span>
            </div>

            <div className="w-[20%] flex justify-center">
              <span className={`px-[12px] py-[3px] rounded-[30px] text-[13px] font-medium capitalize ${getStatusStyles(item.project_status)}`}>
                {item.project_status || 'Active'}
              </span>
            </div>

            <div className="w-[25%] text-center text-[14px] font-normal text-[#8F8F8F]">
               {new Date(item.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>

            <div className="w-[10%] flex justify-end items-center">
               <Link href={`/projects/${item.project_uuid}`}>
                <button className="p-2 hover:bg-gray-100 rounded-full text-[#8F8F8F] transition">
                  <MoreVertical size={20} />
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

      {/* FIXED: Pagination on the RIGHT side */}
      <div className="flex items-center justify-end h-[70px] bg-white px-8">
        <div className="flex items-center gap-[10px]">
          {/* Controls */}
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 transition"><ChevronsLeft size={16} /></button>
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 transition"><ChevronLeft size={16} /></button>

          {/* Page Numbers - Updated to match design image 1 */}
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-[#0B2D72] text-white text-[14px] font-bold">1</button>
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 text-[14px] font-bold">2</button>
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 text-[14px] font-bold">3</button>
          
          <span className="w-[36px] h-[36px] flex items-center justify-center text-black font-bold">...</span>
          
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 text-[14px] font-bold">10</button>

          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 transition"><ChevronRight size={16} /></button>
          <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full border border-[#F2F2F2] text-black hover:bg-gray-50 transition"><ChevronsRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}