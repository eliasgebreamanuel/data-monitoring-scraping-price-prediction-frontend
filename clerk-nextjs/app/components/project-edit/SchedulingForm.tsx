'use client';
import { Plus, ChevronDown, ChevronUp, Trash2, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function SchedulingForm({ form, updateForm, errors = {} }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  const milestones = form.milestones || [];

  const addMilestone = () => {
    const newMilestone = {
      milestone_title: '',
      milestone_description: '',
      milestone_start_date: new Date().toISOString().split('T')[0],
      milestone_end_date: new Date().toISOString().split('T')[0],
    };
    const newMilestones = [...milestones, newMilestone];
    updateForm({ milestones: newMilestones });
    setActiveIndex(newMilestones.length - 1);
  };

  const removeMilestone = (index: number) => {
    const newMilestones = milestones.filter((_: any, i: number) => i !== index);
    updateForm({ milestones: newMilestones });
    setActiveIndex(Math.max(-1, index - 1));
  };

  const updateMilestone = (index: number, field: string, value: string) => {
    const newMilestones = milestones.map((m: any, i: number) => {
      if (i === index) return { ...m, [field]: value };
      return m;
    });
    updateForm({ milestones: newMilestones });
  };

  return (
<<<<<<< HEAD
    <div className="w-full mt-12 pt-8 border-t border-[#DFE4EA] space-y-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <div className="flex items-center justify-between">
        <h2 className="text-[14px] font-bold text uppercase tracking-wider">
          Scheduling & Milestones
        </h2>
=======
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
>>>>>>> fb96d2e40a76b2fd5d94e8e4a813d27a5f13a411
      </div>
      
      {milestones.length > 0 && (
        <div className="space-y-4">
          {milestones.map((m: any, index: number) => {
            const hasError = errors?.[`milestone_${index}_title` ];
            
            return (
              <div key={index} className={`border ${hasError ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg overflow-hidden transition-all shadow-sm`}>
                <div 
                  onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                  className={`p-4 flex items-center justify-between cursor-pointer transition ${activeIndex === index ? 'bg-slate-50 border-b border-[#DFE4EA]' : 'bg-white hover:bg-gray-50'}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-6 h-6 rounded-full ${hasError ? 'bg-red-500' : 'bg-[#0B2D72]'} text-white text-[12px] flex items-center justify-center font-bold`}>
                      {index + 1}
                    </span>
                    <div>
                      <h3 className={`text-[14px] font-bold ${hasError ? 'text-red-500' : 'text-[#1E293B]'}`}>
                        {m.milestone_title || "Untitled Milestone"} 
                      </h3>
                      {activeIndex !== index && (
                        <p className="text-[12px] text-[#8F8F8F]">
                          {m.milestone_start_date} to {m.milestone_end_date}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                        type="button"
                        onClick={(e) => { e.stopPropagation(); removeMilestone(index); }}
                        className="p-1.5 text-[#8F8F8F] hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                    {activeIndex === index ? <ChevronUp size={20} className="text-[#0B2D72]" /> : <ChevronDown size={20} className="text-[#8F8F8F]" />}
                  </div>
                </div>

                {activeIndex === index && (
                  <div className="p-6 space-y-6 bg-white animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-12 gap-8">
                      <div className="col-span-6 space-y-1.5">
                        <label className="text-[14px] font-medium text-[#11181C]">Milestone Title *</label>
                        <input 
                          className={`w-full h-[45px] border ${errors?.[`milestone_${index}_title`] ? 'border-red-500' : 'border-[#DFE4EA]'} rounded-lg px-4 text-[14px] outline-none focus:border-[#0B2D72]`} 
                          placeholder="e.g. Groundbreaking" 
                          value={m.milestone_title} 
                          onChange={(e) => updateMilestone(index, 'milestone_title', e.target.value)} 
                        />
                      </div>
                      <div className="col-span-3 space-y-1.5">
                        <label className="text-[14px] font-medium text-[#11181C]">Start Date</label>
                        <input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] outline-none" value={m.milestone_start_date} onChange={(e) => updateMilestone(index, 'milestone_start_date', e.target.value)} />
                      </div>
                      <div className="col-span-3 space-y-1.5">
                        <label className="text-[14px] font-medium text-[#11181C]">End Date</label>
                        <input type="date" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] outline-none" value={m.milestone_end_date} onChange={(e) => updateMilestone(index, 'milestone_end_date', e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#11181C]">Description</label>
                      <textarea className="w-full min-h-[80px] border border-[#DFE4EA] rounded-lg p-4 text-[14px] outline-none" placeholder="Milestone details..." value={m.milestone_description} onChange={(e) => updateMilestone(index, 'milestone_description', e.target.value)} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={addMilestone}
        className="flex items-center gap-2 px-6 h-[42px] border border-[#0B2D72] rounded-lg text-[14px] font-semibold text-[#0B2D72] bg-white hover:bg-[#0B2D72] hover:text-white transition-all duration-200"
      >
        <Plus size={18} strokeWidth={3} /> {milestones.length === 0 ? "Add Your First Milestone" : "Add Another Milestone"}
      </button>
    </div>
  );
}
