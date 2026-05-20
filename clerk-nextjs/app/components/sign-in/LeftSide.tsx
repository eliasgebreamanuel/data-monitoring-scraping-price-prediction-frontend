import React from 'react';

const LeftSide = () => {
  return (
    <section className="relative hidden min-h-screen w-[708px] flex-col items-center justify-center bg-[#0b2d72] lg:flex shrink-0 overflow-hidden">
      {/* Logo */}
      <div className="absolute left-[48px] top-[33px] z-20">
        <h3 className="font-['Inter'] text-[24px] font-bold tracking-[0.2px] text-white">
          ILS
        </h3>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <div className="absolute h-[524px] w-[524px] rounded-full bg-gradient-to-b from-white/[0.06] to-transparent" />
        <div className="absolute h-[367px] w-[367px] rounded-full bg-gradient-to-b from-white/[0.15] to-transparent" />

        <div className="z-10 mt-[340px] flex flex-col items-center gap-[12px] text-center px-10">
          <h2 className="max-w-[510px] font-['Inter'] text-[20px] leading-[24px] text-white">
            Create your ILS account and get your own dashboard!
          </h2>
          <p className="max-w-[425px] font-['Inter'] text-[14px] leading-[160%] text-[#F8FAFC] opacity-70">
            Track your project timelines and milestones to stay on schedule!
          </p>

          <div className="mt-[32px] flex gap-[16px]">
            <div className="h-[10px] w-[10px] rounded-full bg-white" />
            <div className="h-[10px] w-[10px] rounded-full bg-white opacity-20" />
            <div className="h-[10px] w-[10px] rounded-full bg-white opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeftSide;