'use client';
import { useEffect, useState } from 'react';
import { MapPin, Calendar } from 'lucide-react';

export default function StatusTracker({ project }: { project: any }) {
  const formatDate = (dateStr: string) => 
    new Date(dateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const steps = ['Upload', 'QA', 'QTO', 'BOQ', 'Ready'];
  const [completedSteps, setCompletedSteps] = useState(0);
  const isReady = completedSteps === 5;

  useEffect(() => {
    const checkReports = async () => {
      if (!project?.project_uuid) return;
      
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BIM_API}/bim/reports`, { cache: 'no-store' });
        if (!res.ok) return;
        
        const data = await res.json();
        const list = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(list)) return;
        
        const filtered = list
          .filter((r: any) => (r.project_id || r.project_uuid) === project.project_uuid)
          .sort((a: any, b: any) => {
            const ta = new Date(a.created_at || a.updated_at || 0).getTime();
            const tb = new Date(b.created_at || b.updated_at || 0).getTime();
            return tb - ta;
          });
        
        if (filtered.length === 0) {
          setCompletedSteps(0);
          return;
        }
        
        const latest = filtered[0];
        let completed = 1; // Upload always completed if we have a report entry
        
        const hasQA = Array.isArray(latest.qa) && latest.qa.length > 0;
        const hasQTO = Array.isArray(latest.qto) && latest.qto.length > 0;
        const hasBOQ = Array.isArray(latest.boq) && latest.boq.length > 0;
        
        if (hasQA) completed = 2;
        if (hasQTO) completed = 3;
        if (hasBOQ) completed = 4;
        if (hasQA && hasQTO && hasBOQ) completed = 5; // All ready
        
        setCompletedSteps(completed);
      } catch (err) {
        console.error('Error checking reports:', err);
      }
    };
    
    checkReports();

    const handleBimModelUpdated = (event: Event) => {
      const customEvent = event as CustomEvent<{ projectUuid?: string }>;
      if (customEvent.detail?.projectUuid && customEvent.detail.projectUuid !== project.project_uuid) {
        return;
      }
      checkReports();
    };

    window.addEventListener('bim-model-updated', handleBimModelUpdated);
    return () => window.removeEventListener('bim-model-updated', handleBimModelUpdated);
  }, [project?.project_uuid]);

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
              <span className={`text-[7px] px-2 py-0.5 rounded-full font-bold uppercase ${isReady ? 'text-[#1A8245] bg-[#DAF8E6]' : 'text-[#1A8245] bg-[#DAF8E6]'}`}>
               {isReady ? 'Ready' : project.project_status}
              </span>
           </div>
           <div className="relative w-[62px] h-[62px] border-[5px] border-[#C5CED8] rounded-full flex items-center justify-center bg-[#F8FAFC]">
              <div className={`absolute inset-0 border-[5px] rounded-full ${isReady ? 'border-[#0BAC59] border-t-transparent border-l-transparent' : 'border-[#1E293B] border-t-transparent border-l-transparent'}`}></div>
              <span className="text-[12px] font-bold text-[#1E293B]">{isReady ? '100%' : `${Math.max(20, completedSteps * 20)}%`}</span>
           </div>
        </div>
      </div>

      <div className="relative flex justify-between max-w-[900px] mx-auto px-10">
        <div className="absolute top-5 left-10 right-10 h-[2px] bg-[#DFE4EA] -z-0" />
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber <= completedSteps;

          return (
            <div key={step} className="z-10 flex flex-col items-center gap-2">
              <div
                className={`w-[42px] h-[42px] rounded-full flex items-center justify-center font-bold border-2 ${
                  isCompleted
                    ? 'bg-[#0BAC59] border-[#0BAC59] text-white'
                    : 'bg-[#F9FAFB] border-[#DFE4EA] text-[#11181C]'
                }`}
              >
                {stepNumber}
              </div>
              <span className={`text-[13px] font-medium ${isCompleted ? 'text-[#0BAC59]' : 'text-[#11181C]'}`}>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
