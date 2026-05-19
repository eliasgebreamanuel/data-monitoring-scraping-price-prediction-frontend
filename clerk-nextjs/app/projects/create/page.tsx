"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import Sidebar from "@/app/components/SideBar";
import BIMUpload from "@/app/components/project-create/BIMUpload";
import FinancialLegal from "@/app/components/project-create/FinancialLegal";
import IdentityForm from "@/app/components/project-edit/IdentityForm";
import SchedulingForm from "@/app/components/project-edit/SchedulingForm";

export default function ProjectCreatePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    project_name: "",
    country: "Ethiopia",
    city: "",
    address: "", 
    project_type: "Commercial",
    scope_of_work: "",
    hard_costs_min: "1000",
    hard_costs_max: "5000",
    soft_costs_min: "500",
    soft_costs_max: "2000",
    contract_type: "Lump Sum",
    permit_type: "Building Permits", 
    permit_id: "",
    permit_pdf_name: "",
    bim_file_name: "",
    milestones_title: "",
    milestone_description: "",
    start_date: new Date().toISOString().split('T')[0],
    end_date: new Date().toISOString().split('T')[0],
    currency: "USD",
  });

  const updateForm = (updates: Partial<typeof form>) => {
    setForm(prev => ({ ...prev, ...updates }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const toNum = (val: any) => {
          const n = parseFloat(val);
          return isNaN(n) ? 0 : n;
      };
      const today = new Date().toISOString().split('T')[0];

      // Format payload for the backend/DB
      const payload = {
        project_name: form.project_name || "New Project",
        site_address: form.address || "TBD", 
        project_type: form.project_type,
        scope_of_work: form.scope_of_work || "N/A",
        city: form.city || "Addis Ababa",
        country: form.country || "Ethiopia",
        start_date: form.start_date || today, 
        completion_date: form.end_date || today,
        final_occupancy_date: form.end_date || null,
        hard_costs: `[${toNum(form.hard_costs_min)}, ${toNum(form.hard_costs_max)}]`,
        soft_costs: `[${toNum(form.soft_costs_min)}, ${toNum(form.soft_costs_max)}]`,
        currency: "U", 
        project_status: "Active",
        clerk_user_id: user?.id,
        "Interior model ID": null, 
        contract_types: form.contract_type, 

        // Composite array logic
        permit_numbers: [{
            permit_type: form.permit_type,
            id: form.permit_id || "TBD",
            pdf: form.permit_pdf_name || null
        }], 
        bim_model: form.bim_file_name ? [form.bim_file_name] : [],
        milestones: [{
            milestone_title: form.milestones_title || "Commencement",
            milestone_description: form.milestone_description || "Initial Setup",
            milestone_start_date: form.start_date,
            milestone_end_date: form.end_date
        }],
        pdf: null,
        "ID": form.permit_id || null
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || result.message || "Failed to save project");

      router.push(`/projects/${result.data.project_uuid}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <div className="p-20 text-center font-bold">Synchronizing...</div>;

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1264px] bg-white rounded-[12px] border border-[#DFE4EA] p-8 shadow-sm">
          {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-bold">{error}</div>}

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-[#1E293B]">Create Project</h1>
            <p className="text-xs text-[#8899A8]">Fill in all sections to successfully validate your project.</p>
          </div>

          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-10">
              <BIMUpload form={form} updateForm={updateForm} />
              <IdentityForm form={form} updateForm={updateForm} />
            </div>
            <FinancialLegal form={form} updateForm={updateForm} />
          </div>

          <SchedulingForm form={form} updateForm={updateForm} />

          <div className="flex justify-center gap-4 mt-12 pb-10">
            <button 
              onClick={handleSubmit} 
              disabled={loading} 
              className="w-[240px] h-[50px] bg-[#1E293B] text-white rounded-lg font-semibold shadow-md transition disabled:opacity-50 active:scale-95"
            >
              {loading ? "Creating..." : "Save Project"}
            </button>
            <button onClick={() => router.push('/projects')} className="w-[240px] h-[50px] bg-white text-[#1E293B] border border-[#1E293B] rounded-lg font-semibold">
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}