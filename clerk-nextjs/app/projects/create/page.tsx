"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";

export default function CreateProject() {
  const router = useRouter();
  const { user, isLoaded } = useUser();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    project_name: "",
    address: "",
    project_type: "",
    scope_of_work: "",
    hard_costs: 0,
    soft_costs: 0,
    permit_numbers: "",
    contract_type: "",
    start_date: "",
    milestones_title: "",
    milestone_description: "",
    milestone_start_date: "",
    milestone_end_date: "",
    completion_date: "",
    final_occupancy_date: "",
    currency: "USD",
    project_status: "Pending",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!user) {
      setError("You must be logged in to create a project.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        clerk_user_id: user.id,
        hard_costs: Number(form.hard_costs),
        soft_costs: Number(form.soft_costs),
        permit_numbers: form.permit_numbers
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p !== ""),
      };

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to create project");
      }

      const newProjectId = data.data?.project_uuid;
      if (!newProjectId) throw new Error("No Project ID returned from server");

      router.push(`/projects/${newProjectId}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // UI Styles
  const inputClass = "w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-700 bg-white";
  const labelClass = "block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1";
  const sectionTitle = "text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6";

  if (!isLoaded) return <div className="p-20 text-center animate-pulse">Loading auth...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 pb-24">
      <div className="mb-10">
        <Link href="/projects" className="text-sm font-bold text-blue-600 hover:text-blue-800 transition block mb-2">
          ← Back to Projects List
        </Link>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">New Project</h1>
        <p className="text-slate-500 italic">Connected as: {user?.primaryEmailAddress?.emailAddress}</p>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl text-sm font-semibold">
          Error: {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-10">
        
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>1. Project Identity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className={labelClass}>Project Name</label>
              <input name="project_name" placeholder="e.g. Skyline Tower" className={inputClass} onChange={handleChange} required />
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Site Address</label>
              <input name="address" placeholder="Full street address" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Project Type</label>
              <input name="project_type" placeholder="e.g. Residential" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Contract Type</label>
              <input name="contract_type" placeholder="e.g. Lump Sum" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Initial Status</label>
              <select name="project_status" className={inputClass} onChange={handleChange}>
                <option value="Pending">Pending</option>
                <option value="Active">Active</option>
                <option value="Beginning">Beginning</option>
                <option value="Delayed">Delayed</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className={labelClass}>Scope of Work</label>
              <textarea name="scope_of_work" rows={4} placeholder="Summarize the project objectives..." className={inputClass} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>2. Budget & Permits</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className={labelClass}>Currency</label>
              <select name="currency" className={inputClass} onChange={handleChange}>
                <option value="USD">USD ($)</option>
                <option value="ETB">ETB (Br)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Hard Costs</label>
              <input name="hard_costs" type="number" placeholder="0.00" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Soft Costs</label>
              <input name="soft_costs" type="number" placeholder="0.00" className={inputClass} onChange={handleChange} required />
            </div>
            <div className="md:col-span-3">
              <label className={labelClass}>Permit Numbers (Separate by commas)</label>
              <input name="permit_numbers" placeholder="P-101, B-202" className={inputClass} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h2 className={sectionTitle}>3. Key Milestones & Dates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className={labelClass}>Project Start Date</label>
              <input name="start_date" type="date" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Est. Completion</label>
              <input name="completion_date" type="date" className={inputClass} onChange={handleChange} required />
            </div>
            <div>
              <label className={labelClass}>Final Occupancy</label>
              <input name="final_occupancy_date" type="date" className={inputClass} onChange={handleChange} required />
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">Initial Milestone</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className={labelClass}>Milestone Title</label>
                    <input name="milestones_title" placeholder="e.g. Groundbreaking" className={inputClass} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                    <label className={labelClass}>Description</label>
                    <textarea name="milestone_description" rows={2} className={inputClass} onChange={handleChange} required />
                </div>
                <div>
                    <label className={labelClass}>Milestone Start</label>
                    <input name="milestone_start_date" type="date" className={inputClass} onChange={handleChange} required />
                </div>
                <div>
                    <label className={labelClass}>Milestone End</label>
                    <input name="milestone_end_date" type="date" className={inputClass} onChange={handleChange} required />
                </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-6 pt-6">
           <Link href="/projects" className="text-slate-500 font-bold hover:text-slate-800 transition">
             Cancel
           </Link>
           <button 
             type="submit" 
             disabled={loading}
             className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all disabled:opacity-50"
           >
             {loading ? "Creating Project..." : "Launch Project"}
           </button>
        </div>
      </form>
    </div>
  );
}