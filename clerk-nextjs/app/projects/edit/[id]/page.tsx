"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getProject, updateProject } from "@/lib/projectApi";

export default function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params); // Get the ID from the URL

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<any>(null);

  // 1. Fetch existing data when page loads
  useEffect(() => {
    async function loadProject() {
      try {
        const res = await getProject(id);
        if (res.success) {
          // Convert permit_numbers array back to a comma-separated string for the input
          const projectData = res.data;
          setForm({
            ...projectData,
            permit_numbers: projectData.permit_numbers?.join(", ") || "",
          });
        } else {
          setError("Could not find project data");
        }
      } catch (err) {
        setError("Failed to load project");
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
      // Prepare payload (match backend expectations)
      const payload = {
        ...form,
        hard_costs: Number(form.hard_costs),
        soft_costs: Number(form.soft_costs),
        permit_numbers: typeof form.permit_numbers === 'string' 
            ? form.permit_numbers.split(",").map((p: string) => p.trim())
            : form.permit_numbers,
      };

      const data = await updateProject(id, payload);

      if (!data.success) throw new Error(data.error || "Update failed");

      // Redirect back to detail page
      router.push(`/projects/${id}`);
      router.refresh(); // Refresh server data
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-medium">Loading project details...</div>;
  if (!form) return <div className="p-20 text-center text-red-500">Project not found.</div>;

  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-700 bg-white";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";

  return (
    <div className="max-w-4xl mx-auto p-6 pb-20">
      <div className="mb-8">
        <Link href={`/projects/${id}`} className="text-sm text-slate-500 hover:text-blue-600 transition flex items-center gap-1 mb-4">
          ← Back to Project
        </Link>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Project</h1>
        <p className="text-slate-500">Update the details for <span className="font-semibold text-slate-800">{form.project_name}</span></p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-sm font-medium">
          ⚠️ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* GENERAL INFO */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">General Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Project Name</label>
              <input name="project_name" value={form.project_name} required className={inputClass} onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Site Address</label>
              <input name="address" value={form.address} required className={inputClass} onChange={handleChange} />
            </div>
            <div>
              <label className={labelClass}>Status</label>
              <select name="project_status" value={form.project_status} className={inputClass} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="Beginning">Beginning</option>
                <option value="Delayed">Delayed</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
               <label className={labelClass}>Project Type</label>
               <input name="project_type" value={form.project_type} className={inputClass} onChange={handleChange} />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Scope of Work</label>
              <textarea name="scope_of_work" rows={3} value={form.scope_of_work} className={inputClass} onChange={handleChange} />
            </div>
          </div>
        </div>

        {/* FINANCIALS */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">Financials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Currency</label>
              <select name="currency" value={form.currency} className={inputClass} onChange={handleChange}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="ETB">ETB</option>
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
          </div>
        </div>

        {/* SUBMIT */}
        <div className="flex items-center justify-end gap-4">
           <Link href={`/projects/${id}`} className="text-slate-500 font-semibold">Cancel</Link>
           <button 
             type="submit" 
             disabled={saving}
             className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition disabled:opacity-50"
           >
             {saving ? "Saving Changes..." : "Update Project"}
           </button>
        </div>
      </form>
    </div>
  );
}