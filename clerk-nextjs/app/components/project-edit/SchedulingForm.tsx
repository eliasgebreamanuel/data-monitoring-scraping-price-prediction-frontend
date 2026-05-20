// 'use client';
// import { Calendar, Plus } from 'lucide-react';

// export default function SchedulingForm({ form, updateForm, errors }: any) {
//   return (
//     <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6">
//       <h2 className="text-[14px] font-bold text-[#1E293B]">Scheduling & Milestones</h2>
//       <div className="grid grid-cols-12 gap-8">
//         <div className="col-span-6 space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">Milestone Title *</label>
//           <input 
//             className={`w-full h-[45px] border ${errors?.milestones_title ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg px-4 text-[14px]`} 
//             placeholder="e.g. Project Commencement" 
//             value={form.milestones_title} 
//             onChange={(e) => updateForm({ milestones_title: e.target.value })} 
//           />
//           {errors?.milestones_title && <p className="text-red-500 text-[12px] font-medium">{errors.milestones_title}</p>}
//         </div>
//         <div className="col-span-3 space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">Start Date *</label>
//           <div className="relative">
//             <input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px]" value={form.start_date} onChange={(e) => updateForm({ start_date: e.target.value })} />
//             <Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} />
//           </div>
//         </div>
//         <div className="col-span-3 space-y-1.5">
//           <label className="text-[14px] font-medium text-[#11181C]">End Date *</label>
//           <div className="relative">
//             <input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px]" value={form.end_date} onChange={(e) => updateForm({ end_date: e.target.value })} />
//             <Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} />
//           </div>
//         </div>
//       </div>
//       <div className="space-y-1.5">
//         <label className="text-[14px] font-medium text-[#11181C]">Description *</label>
//         <textarea className="w-full min-h-[167px] border border-[#DFE4EA] rounded-lg p-4 text-[14px]" placeholder="Detailed description..." value={form.milestone_description} onChange={(e) => updateForm({ milestone_description: e.target.value })} />
//       </div>
//       <button type="button" className="flex items-center gap-2 px-4 py-2 border border-[#DFE4EA] rounded-lg text-[15px] font-medium bg-white hover:bg-slate-50 transition">
//         <Plus size={18} /> Add More
//       </button>
//     </div>
//   );
// }

'use client';
import { Calendar, Plus, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function SchedulingForm({ form, updateForm, errors }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  const addMilestone = () => {
    const newMilestone = {
      milestone_title: '',
      milestone_description: '',
      milestone_start_date: new Date().toISOString().split('T')[0],
      milestone_end_date: new Date().toISOString().split('T')[0],
    };
    const newMilestones = [...form.milestones, newMilestone];
    updateForm({ milestones: newMilestones });
    setActiveIndex(newMilestones.length - 1);
  };

  const removeMilestone = (index: number) => {
    if (form.milestones.length === 1) return;
    const newMilestones = form.milestones.filter((_: any, i: number) => i !== index);
    updateForm({ milestones: newMilestones });
    setActiveIndex(Math.max(0, index - 1));
  };

  const updateMilestone = (index: number, field: string, value: string) => {
    const newMilestones = form.milestones.map((m: any, i: number) => {
      if (i === index) return { ...m, [field]: value };
      return m;
    });
    updateForm({ milestones: newMilestones });
  };

  return (
    <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6">
      <h2 className="text-[14px] font-bold text-[#1E293B]">Scheduling & Milestones</h2>

      <div className="space-y-4">
        {form.milestones.map((m: any, index: number) => (
          <div key={index} className={`border ${errors[`milestone_${index}_title`] ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg overflow-hidden`}>
            <div
              onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
              className={`p-4 flex items-center justify-between cursor-pointer transition ${activeIndex === index ? 'bg-slate-50 border-b border-[#DFE4EA]' : 'bg-white'}`}
            >
              <div className="flex items-center gap-4">
                <span className={`w-6 h-6 rounded-full ${errors[`milestone_${index}_title`] ? 'bg-red-500' : 'bg-[#1E293B]'} text-white text-[12px] flex items-center justify-center`}>
                  {index + 1}
                </span>
                <div>
                  <h3 className={`text-[14px] font-bold ${errors[`milestone_${index}_title`] ? 'text-red-500' : 'text-[#1E293B]'}`}>
                    {m.milestone_title || 'Untitled Milestone'}
                    {errors[`milestone_${index}_title`] && <span className="ml-2 text-[12px] font-normal">(Validation Error)</span>}
                  </h3>
                  {activeIndex !== index && (
                    <p className="text-[12px] text-[#8899A8]">
                      {m.milestone_start_date} to {m.milestone_end_date}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {form.milestones.length > 1 && (
                  <Trash2
                    size={18}
                    className="text-red-400 hover:text-red-600 mr-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeMilestone(index);
                    }}
                  />
                )}
                {activeIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {activeIndex === index && (
              <div className="p-6 space-y-6 bg-white">
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-6 space-y-1.5">
                    <label className="text-[14px] font-medium text-[#11181C]">Milestone Title *</label>
                    <input
                      className={`w-full h-[45px] border ${errors[`milestone_${index}_title`] ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg px-4 text-[14px]`}
                      placeholder="e.g. Groundbreaking"
                      value={m.milestone_title}
                      onChange={(e) => updateMilestone(index, 'milestone_title', e.target.value)}
                    />
                    {errors[`milestone_${index}_title`] && (
                      <p className="text-red-500 text-[12px] font-medium">{errors[`milestone_${index}_title`]}</p>
                    )}
                  </div>
                  <div className="col-span-3 space-y-1.5">
                    <label className="text-[14px] font-medium text-[#11181C]">Start Date *</label>
                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px]"
                        value={m.milestone_start_date}
                        onChange={(e) => updateMilestone(index, 'milestone_start_date', e.target.value)}
                      />
                      <Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} />
                    </div>
                  </div>
                  <div className="col-span-3 space-y-1.5">
                    <label className="text-[14px] font-medium text-[#11181C]">End Date *</label>
                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px]"
                        value={m.milestone_end_date}
                        onChange={(e) => updateMilestone(index, 'milestone_end_date', e.target.value)}
                      />
                      <Calendar className="absolute right-4 top-3 text-[#8899A8] pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[14px] font-medium text-[#11181C]">Description *</label>
                  <textarea
                    className="w-full min-h-[120px] border border-[#DFE4EA] rounded-lg p-4 text-[14px]"
                    placeholder="Milestone details..."
                    value={m.milestone_description}
                    onChange={(e) => updateMilestone(index, 'milestone_description', e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addMilestone}
        className="flex items-center gap-2 px-4 py-2 border border-[#1E293B] rounded-lg text-[14px] font-semibold text-[#1E293B] bg-white hover:bg-slate-50 transition"
      >
        <Plus size={18} /> Add Milestone
      </button>
    </div>
  );
}
