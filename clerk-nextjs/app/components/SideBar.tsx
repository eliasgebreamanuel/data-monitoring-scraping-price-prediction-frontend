// 'use client';
// import { ClipboardList } from 'lucide-react';
// import Link from 'next/link';

// export default function Sidebar() {
//   return (
//     <aside className="fixed left-0 top-0 h-screen w-[223px] bg-[#1E293B] border-r border-[#1E293B] flex flex-col items-center py-6">
//       {/* Logo Section */}
//       <div className="mb-10 text-center">
//         <h3 className="font-['Inter'] text-[24px] font-bold tracking-[0.2px] text-white">
//           ILS
//         </h3>
//       </div>

//       {/* Menu Section */}
//       <nav className="w-full px-[14px]">
//         <Link 
//           href="/project" 
//           className="flex h-[40px] w-full items-center gap-[10px] rounded-[4px] bg-white px-[12px] text-[#1E293B] transition"
//         >
//           <ClipboardList size={18} />
//           <span className="font-['Inter'] text-[13px] font-medium">Projects</span>
//         </Link>
//       </nav>
//     </aside>
//   );
// }
'use client';
import { useState } from 'react';
import { ClipboardList, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-[#1E293B] border-r border-[#1E293B] flex flex-col items-center py-6 transition-all duration-300 z-50 ${
        isCollapsed ? 'w-[80px]' : 'w-[223px]'
      }`}
    >
      {/* Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-10 bg-white border border-[#DFE4EA] rounded-full p-1 text-[#1E293B] hover:bg-gray-100 shadow-md transition-transform active:scale-90"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Logo Section - Always shows "ILS" */}
      <div className={`mb-10 text-center transition-all duration-300 ${isCollapsed ? 'scale-90' : 'scale-100'}`}>
        <h3 className="font-['Inter'] text-[24px] font-bold tracking-[0.2px] text-white">
          ILS
        </h3>
      </div>

      {/* Menu Section */}
      <nav className="w-full px-[14px]">
        <Link 
          href="/project" 
          className={`flex h-[40px] w-full items-center rounded-[4px] bg-white text-[#1E293B] transition-all duration-300 overflow-hidden ${
            isCollapsed ? 'justify-center px-0' : 'gap-[10px] px-[12px]'
          }`}
        >
          <ClipboardList size={18} className="shrink-0" />
          
          {/* Label: Only visible when NOT collapsed */}
          <span className={`font-['Inter'] text-[13px] font-medium whitespace-nowrap transition-opacity duration-300 ${
            isCollapsed ? 'opacity-0 w-0' : 'opacity-100'
          }`}>
            Projects
          </span>
        </Link>
      </nav>
    </aside>
  );
}