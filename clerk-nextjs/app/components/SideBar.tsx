'use client';
import { useState } from 'react';
import { 
  LayoutGrid, 
  ChevronRight, 
  ChevronsUpDown, 
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useUser } from '@clerk/nextjs';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const { isLoaded, isSignedIn, user } = useUser();

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-[#0B2D72] transition-all duration-300 z-50 flex flex-col border-r border-[#0B2D72] shadow-xl ${
        isCollapsed ? 'w-[80px]' : 'w-[223px]'
      }`}
      style={{ borderRadius: '0 24px 24px 0', fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="flex items-center justify-between px-4 py-6 h-[64px]">
        {!isCollapsed && (
          <h3 className="text-[19px] font-bold text-white tracking-tight">
            ILS
          </h3>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`text-white hover:bg-white/10 p-1 rounded transition-colors ${isCollapsed ? 'mx-auto' : ''}`}
        >
          <ChevronsUpDown size={18} />
        </button>
      </div>

      <div className="flex-1 px-3 overflow-y-auto mt-2">
        {!isCollapsed && (
          <div className="px-2 py-2">
            <span className="text-[12px] font-normal text-[#BABABA] uppercase tracking-wider">
              Main Actions
            </span>
          </div>
        )}

        <nav className="space-y-2 mt-1">
          <Link 
            href="/projects" 
            className={`flex items-center justify-between h-[40px] rounded-[8px] transition-all duration-200 ${
              isCollapsed 
                ? 'justify-center bg-transparent text-white' 
                : 'bg-[#F2F2F2] px-3 text-black'
            }`}
          >
            <div className="flex items-center gap-3">
              <LayoutGrid size={18} className={isCollapsed ? 'text-white' : 'text-black'} />
              {!isCollapsed && (
                <span className="text-[16px] font-normal">Projects</span>
              )}
            </div>
            {!isCollapsed && <ChevronRight size={16} className="text-black" />}
          </Link>
        </nav>
      </div>

      <div className="p-3 mb-4">
        <div 
          className={`flex items-center rounded-xl p-2 cursor-pointer hover:bg-white/5 transition-colors ${
            isCollapsed ? 'justify-center' : 'gap-3'
          }`}
        >
          <div className="h-8 w-8 rounded-lg overflow-hidden shrink-0 bg-white/20 flex items-center justify-center">
            {isLoaded && user?.imageUrl ? (
              <Image 
                src={user.imageUrl} 
                alt="Profile" 
                width={32} 
                height={32} 
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-blue-400 animate-pulse" />
            )}
          </div>
          
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold text-white truncate">
                  {isLoaded && isSignedIn ? user.fullName : 'Loading...'}
                </p>
              </div>
              <ChevronsUpDown size={16} className="text-white shrink-0" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}