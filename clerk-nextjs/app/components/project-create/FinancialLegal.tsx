'use client';
import { ChevronDown, ChevronUp, CloudUpload, FileCheck, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export default function FinancialLegal({ form, updateForm, errors }: any) {
  const [activePermitIndex, setActivePermitIndex] = useState(0);

  const hMin = parseFloat(form.hard_costs_min) || 0;
  const hMax = parseFloat(form.hard_costs_max) || 0;
  const sMin = parseFloat(form.soft_costs_min) || 0;
  const sMax = parseFloat(form.soft_costs_max) || 0;

  // Range validations
  const hardCostRangeError =
    form.hard_costs_min &&
    form.hard_costs_max &&
    hMax < hMin;

  const softCostRangeError =
    form.soft_costs_min &&
    form.soft_costs_max &&
    sMax < sMin;

  const total = (hMin + hMax + sMin + sMax) / 2;

  const addPermit = () => {
    const newPermit = { permit_type: "Building Permits", id: "", pdf_name: "" };
    updateForm({ permit_numbers: [...form.permit_numbers, newPermit] });
    setActivePermitIndex(form.permit_numbers.length);
  };

  const removePermit = (index: number) => {
    if (form.permit_numbers.length === 1) return;
    const filtered = form.permit_numbers.filter((_: any, i: number) => i !== index);
    updateForm({ permit_numbers: filtered });
    setActivePermitIndex(0);
  };

  const updatePermit = (index: number, updates: any) => {
    const updated = form.permit_numbers.map((p: any, i: number) =>
      i === index ? { ...p, ...updates } : p
    );
    updateForm({ permit_numbers: updated });
  };

  return (
    <div className="space-y-8">
      <h2 className="text-[14px] font-bold text-[#1E293B]">
        Financial and Legal *
      </h2>

      <div className="grid grid-cols-2 gap-6">
        
        {/* Hard Cost */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            Hard Cost
          </label>

          <div className="flex items-center gap-2">
<<<<<<< HEAD
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.hard_costs_min} onChange={(e)=>updateForm({hard_costs_min: e.target.value})} />
            <span>-</span>
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.hard_costs_max} onChange={(e)=>updateForm({hard_costs_max: e.target.value})} />
=======
            <input
              type="number"
              className={`w-full h-[45px] border ${
                errors?.hard_costs || hardCostRangeError
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-3 text-[14px]`}
              value={form.hard_costs_min}
              onChange={(e) =>
                updateForm({ hard_costs_min: e.target.value })
              }
            />

            <span>-</span>

            <input
              type="number"
              className={`w-full h-[45px] border ${
                errors?.hard_costs || hardCostRangeError
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-3 text-[14px]`}
              value={form.hard_costs_max}
              onChange={(e) =>
                updateForm({ hard_costs_max: e.target.value })
              }
            />
>>>>>>> Dev
          </div>

          {errors?.hard_costs && (
            <p className="text-red-500 text-[12px] font-medium mt-1">
              {errors.hard_costs}
            </p>
          )}

          {hardCostRangeError && (
            <p className="text-red-500 text-[12px] font-medium mt-1">
              Upper range must be greater than lower range.
            </p>
          )}
        </div>

        {/* Soft Cost */}
        <div className="space-y-1.5">
          <label className="text-[14px] font-medium text-[#11181C]">
            Soft Cost
          </label>

          <div className="flex items-center gap-2">
<<<<<<< HEAD
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.soft_costs_min} onChange={(e)=>updateForm({soft_costs_min: e.target.value})} />
            <span>-</span>
            <input type="number" className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-3 text-[14px] text-[#1E293B] bg-white" value={form.soft_costs_max} onChange={(e)=>updateForm({soft_costs_max: e.target.value})} />
=======
            <input
              type="number"
              className={`w-full h-[45px] border ${
                softCostRangeError
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-3 text-[14px]`}
              value={form.soft_costs_min}
              onChange={(e) =>
                updateForm({ soft_costs_min: e.target.value })
              }
            />

            <span>-</span>

            <input
              type="number"
              className={`w-full h-[45px] border ${
                softCostRangeError
                  ? 'border-red-500'
                  : 'border-[#DFE4EA]'
              } rounded-lg px-3 text-[14px]`}
              value={form.soft_costs_max}
              onChange={(e) =>
                updateForm({ soft_costs_max: e.target.value })
              }
            />
          </div>

          {softCostRangeError && (
            <p className="text-red-500 text-[12px] font-medium mt-1">
              Upper range must be greater than lower range.
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center border border-[#DBDBDB] rounded-[13px] bg-white h-[110px] overflow-hidden shadow-sm">
        <div className="bg-[#F4F4F5] h-full flex flex-col justify-center px-6 border-r border-[#DBDBDB] flex-1">
          <span className="text-[12px] font-medium text-[#11181C]">
            Total (Calculated)
          </span>

          <span className="text-[18px] font-bold text-[#11181C]">
            {total.toLocaleString()} $
          </span>
        </div>

        <div className="flex-[1.5] flex items-center justify-around px-4 text-slate-700">
          <div className="space-y-1 text-[11px]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#0BAC59]" />
              Hard: {((hMin + hMax) / 2).toLocaleString()} $
            </div>

            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1E293B]" />
              Soft: {((sMin + sMax) / 2).toLocaleString()} $
            </div>
          </div>

          <div className="w-12 h-12">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="transparent"
                stroke="#0BAC59"
                strokeWidth="3.5"
                strokeDasharray="60 40"
              />

              <circle
                cx="18"
                cy="18"
                r="15.9"
                fill="transparent"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeDasharray="40 100"
                strokeDashoffset="-60"
              />
            </svg>
>>>>>>> Dev
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-[14px] font-medium text-[#11181C]">
          Contract Type *
        </label>

        <div className="relative">
          <select
            className="w-full h-[45px] border border-[#DFE4EA] rounded-lg px-4 text-[14px] appearance-none bg-white"
            value={form.contract_type}
            onChange={(e) =>
              updateForm({ contract_type: e.target.value })
            }
          >
            <option value="Lump Sum">Lump Sum</option>
            <option value="Fixed Price">Fixed Price</option>
            <option value="Cost Plus">Cost Plus</option>
          </select>

          <ChevronDown
            className="absolute right-4 top-3 text-slate-400 pointer-events-none"
            size={18}
          />
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-[14px] font-medium text-[#11181C]">
          Permit Numbers *
        </label>

        {form.permit_numbers.map((permit: any, index: number) => (
          <div
            key={index}
            className={`border ${
              errors[`permit_${index}_id`]
                ? 'border-red-500'
                : 'border-[#DFE4EA]'
            } rounded-lg bg-white overflow-hidden shadow-sm`}
          >
            <div
              onClick={() =>
                setActivePermitIndex(
                  activePermitIndex === index ? -1 : index
                )
              }
              className="p-4 flex items-center justify-between cursor-pointer bg-slate-50 border-b border-[#DFE4EA]"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full ${
                    errors[`permit_${index}_id`]
                      ? 'bg-red-500'
                      : 'bg-[#1E293B]'
                  } text-white text-[10px] flex items-center justify-center font-bold`}
                >
                  {index + 1}
                </div>

                <span
                  className={`text-[13px] font-bold ${
                    errors[`permit_${index}_id`]
                      ? 'text-red-500'
                      : 'text-[#1E293B]'
                  }`}
                >
                  {permit.permit_type}{' '}
                  {permit.id ? `- ${permit.id}` : '(New)'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {form.permit_numbers.length > 1 && (
                  <Trash2
                    size={16}
                    className="text-red-400 hover:text-red-600 mr-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePermit(index);
                    }}
                  />
                )}

                {activePermitIndex === index ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </div>
            </div>

            {activePermitIndex === index && (
              <div className="p-4 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium">
                    Permit Type
                  </label>

                  <div className="relative">
                    <select
                      className="w-full h-[40px] border border-[#DFE4EA] rounded-lg px-3 text-[13px] appearance-none bg-white"
                      value={permit.permit_type}
                      onChange={(e) =>
                        updatePermit(index, {
                          permit_type: e.target.value,
                        })
                      }
                    >
                      <option value="Building Permits">
                        Building Permits
                      </option>

                      <option value="Zoning Permits">
                        Zoning Permits
                      </option>

                      <option value="Environmental Permits">
                        Environmental Permits
                      </option>
                    </select>

                    <ChevronDown
                      className="absolute right-3 top-2.5 text-slate-400"
                      size={16}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium">
                    ID *
                  </label>

                  <input
                    className={`w-full h-[40px] border ${
                      errors[`permit_${index}_id`]
                        ? 'border-red-500'
                        : 'border-[#DFE4EA]'
                    } rounded-lg px-3 text-[13px]`}
                    placeholder="e.g. BP-001"
                    value={permit.id}
                    onChange={(e) =>
                      updatePermit(index, { id: e.target.value })
                    }
                  />

                  {errors[`permit_${index}_id`] && (
                    <p className="text-red-500 text-[11px] font-medium">
                      {errors[`permit_${index}_id`]}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[13px] font-medium">
                    PDF Upload
                  </label>

                  <input
                    type="file"
                    className="hidden"
                    id={`file-${index}`}
                    accept=".pdf"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f)
                        updatePermit(index, { pdf_name: f.name });
                    }}
                  />

                  <label
                    htmlFor={`file-${index}`}
                    className="w-full h-[80px] border border-dashed border-[#DBDBDB] rounded-lg flex flex-col items-center justify-center bg-slate-50 cursor-pointer"
                  >
                    {permit.pdf_name ? (
                      <FileCheck
                        className="text-green-600 mb-1"
                        size={20}
                      />
                    ) : (
                      <CloudUpload
                        size={20}
                        className="mb-1 text-[#1E293B]"
                      />
                    )}

                    <p className="text-[11px] text-[#637381] truncate px-2 w-full text-center">
                      {permit.pdf_name || "Select Permit PDF"}
                    </p>
                  </label>
                </div>
              </div>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addPermit}
          className="flex items-center gap-2 px-4 py-3 border border-[#1E293B] rounded-lg text-[13px] font-semibold text-[#1E293B] bg-white hover:bg-slate-50 transition w-full justify-center shadow-sm"
        >
          <Plus size={16} /> Add Another Permit
        </button>
      </div>
    </div>
  );
}
