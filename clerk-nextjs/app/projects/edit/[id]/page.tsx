"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getProject, updateProject } from "@/app/lib/projectApi";

export default function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    async function loadProject() {
      try {
        const res = await getProject(id);
        if (res.success) {
          const data = res.data;
          setForm({
            ...data,
            permit_numbers: data.permit_numbers?.join(", ") || "",
          });
        } else {
          setError("Project not found");
        }
      } catch (err) {
        setError("Failed to load project details");
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        project_name: form.project_name,
        address: form.address,
        project_type: form.project_type,
        scope_of_work: form.scope_of_work,
        hard_costs: Number(form.hard_costs),
        soft_costs: Number(form.soft_costs),
        contract_type: form.contract_type,
        currency: form.currency,
        project_status: form.project_status,
        start_date: form.start_date,
        completion_date: form.completion_date,
        final_occupancy_date: form.final_occupancy_date,
        milestones_title: form.milestones_title,
        milestone_description: form.milestone_description,
        milestone_start_date: form.milestone_start_date,
        milestone_end_date: form.milestone_end_date,
        owner_uuid: form.owner_uuid, // Keep the same owner
        permit_numbers: typeof form.permit_numbers === 'string' 
            ? form.permit_numbers.split(",").map((p: string) => p.trim()).filter((p: string) => p !== "")
            : form.permit_numbers,
      };

      const data = await updateProject(id, payload);
      if (!data.success) throw new Error(data.error || "Update failed");

      router.push(`/projects/${id}`);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-20 text-center animate-pulse text-slate-500 font-medium">Loading project data...</div>;
  if (!form) return <div className="p-20 text-center text-red-500 font-bold">Error: Project not found</div>;

  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-700 bg-white";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";
  const sectionTitle = "text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6";

  return (
    <div className="max-w-5xl mx-auto p-6 pb-24">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <Link href={`/projects/${id}`} className="text-sm font-bold text-blue-600 hover:text-blue-800 transition block mb-2">
            ← Cancel and Return
          </Link>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Edit Project</h1>
          <p className="text-slate-500">System ID: {id}</p>
        </div>
        <div className="hidden md:block">
            <span className="text-xs font-bold text-slate-400 uppercase">Last Updated:</span>
            <p className="text-sm font-medium text-slate-600">{new Date(form.updated_at).toLocaleString()}</p>
        </div>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl text-sm font-semibold">
          Error: {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
        
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>1. Project Core Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Project Name</label>
              <input name="project_name" value={form.project_name} className={inputClass} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Site Address</label>
              <input name="address" value={form.address} className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Project Type</label>
              <input name="project_type" value={form.project_type} placeholder="e.g. High Rise" className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Contract Type</label>
              <input name="contract_type" value={form.contract_type} placeholder="e.g. Fixed Price" className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Current Status</label>
              <select name="project_status" value={form.project_status} className={inputClass} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="Beginning">Beginning</option>
                <option value="Delayed">Delayed</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Detailed Scope of Work</label>
              <textarea name="scope_of_work" rows={4} value={form.scope_of_work} className={inputClass} onChange={handleChange} />
            </div>
          </div>
        </div>

        {/* SECTION 2: FINANCIALS & COMPLIANCE */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>2. Financials & Compliance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Currency Code</label>
              <select name="currency" value={form.currency} className={inputClass} onChange={handleChange}>
                <option value="USD">USD</option>
                <option value="ETB">ETB</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Hard Costs</label>
              <input name="hard_costs" type="number" value={form.hard_costs} className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Soft Costs</label>
              <input name="soft_costs" type="number" value={form.soft_costs} className={inputClass} onChange={handleChange} />
            </div>
            <div className="md:col-span-3">
              <label className={labelClass}>Permit Numbers (Separate by commas)</label>
              <input name="permit_numbers" value={form.permit_numbers} className={inputClass} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>3. Critical Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Project Start Date</label>
              <input name="start_date" type="date" value={form.start_date} className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Estimated Completion</label>
              <input name="completion_date" type="date" value={form.completion_date} className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Final Occupancy Date</label>
              <input name="final_occupancy_date" type="date" value={form.final_occupancy_date} className={inputClass} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-inner">
          <h2 className={sectionTitle}>4. Active Milestone Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Milestone Title</label>
              <input name="milestones_title" value={form.milestones_title} className={inputClass} onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Milestone Description</label>
              <textarea name="milestone_description" rows={2} value={form.milestone_description} className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Milestone Start</label>
              <input name="milestone_start_date" type="date" value={form.milestone_start_date} className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Milestone End</label>
              <input name="milestone_end_date" type="date" value={form.milestone_end_date} className={inputClass} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-6 pt-6">
           <Link href={`/projects/${id}`} className="text-slate-500 font-bold hover:text-slate-800 transition">
             Discard Changes
           </Link>
           <button 
             type="submit" 
             disabled={saving}
             className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0"
           >
             {saving ? "Saving Updates..." : "Save Project Changes"}
           </button>
        </div>
      </form>
    </div>
  );
}