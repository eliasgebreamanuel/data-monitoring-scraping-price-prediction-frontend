
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import CreateHeader from "@/app/components/project-create/CreateHeader";
import FinancialLegal from "@/app/components/project-create/FinancialLegal";
import UploadSections from "@/app/components/project-create/UploadSections";
import IdentityForm from "@/app/components/project-edit/IdentityForm";
import SchedulingForm from "@/app/components/project-edit/SchedulingForm";
import Sidebar from "@/app/components/SideBar";


export default function ProjectCreatePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    project_name: "Lumiere Office Building",
    address: "Bole Road, Addis Ababa, Ethiopia",
    project_type: "Commercial",
    scope_of_work: "Design and construction of a 10-story office building...",
    hard_costs: 12340,
    soft_costs: 13340,
    permit_numbers: "P-101, B-202",
    contract_type: "Lump Sum",
    start_date: "2026-05-08",
    milestones_title: "Project Completion",
    milestone_description: "Modern mixed-use commercial building...",
    milestone_start_date: "2026-05-08",
    milestone_end_date: "2027-09-08",
    completion_date: "2027-09-08",
    final_occupancy_date: "2027-09-08",
    currency: "USD",
    project_status: "Active",
  });

  const updateForm = (updates: Partial<typeof form>) => {
    setForm(prev => ({ ...prev, ...updates }));
  };

  const handleSubmit = async () => {
    if (!user) {
      setError("You must be logged in to create a project.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const payload = {
        project_name: form.project_name,
        address: form.address,
        project_type: form.project_type,
        scope_of_work: form.scope_of_work,
        hard_costs: Number(form.hard_costs),
        soft_costs: Number(form.soft_costs),
        permit_numbers: form.permit_numbers
          .split(",")
          .map((p) => p.trim())
          .filter((p) => p !== ""),
        contract_type: form.contract_type,
        start_date: form.start_date,
        milestones_title: form.milestones_title,
        milestone_description: form.milestone_description,
        milestone_start_date: form.milestone_start_date,
        milestone_end_date: form.milestone_end_date,
        completion_date: form.completion_date,
        final_occupancy_date: form.final_occupancy_date,
        currency: form.currency,
        project_status: form.project_status,
        clerk_user_id: user.id,
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!result.success) {
        throw new Error(result.error || "Failed to create project");
      }

      router.push(`/projects/${result.data.project_uuid}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10 pb-20">
        <div className="mx-auto max-w-[1153px]">
          <CreateHeader />
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-8 shadow-sm space-y-12">
            <div className="flex gap-[60px] items-start">
               <div className="flex-1 space-y-10">
                  <UploadSections />
                  <IdentityForm form={form} updateForm={updateForm} /> 
               </div>
               <FinancialLegal form={form} updateForm={updateForm} />
            </div>
            
            <SchedulingForm form={form} updateForm={updateForm} />

            <div className="flex justify-center gap-4 pt-8">
              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="w-[222px] h-[45px] rounded-lg bg-[#1E293B] text-white font-medium hover:bg-slate-800 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Save"}
              </button>
              <button 
                onClick={() => router.push('/projects')}
                className="w-[216px] h-[45px] rounded-lg border border-[#1E293B] bg-white text-[#1E293B] font-medium hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}