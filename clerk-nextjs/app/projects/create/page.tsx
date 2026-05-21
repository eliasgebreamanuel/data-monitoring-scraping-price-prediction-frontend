"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser, useAuth } from "@clerk/nextjs";
import { createProject } from "@/app/lib/projectApi";
import Sidebar from "@/app/components/SideBar";
import BIMUpload from "@/app/components/project-create/BIMUpload";
import FinancialLegal from "@/app/components/project-create/FinancialLegal";
import IdentityForm from "@/app/components/project-edit/IdentityForm";
import SchedulingForm from "@/app/components/project-edit/SchedulingForm";

export default function ProjectCreatePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const { getToken } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState("");

  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    project_name: "",
    country: "Ethiopia",
    city: "",
    site_address: "", 
    project_type: "Commercial",
    scope_of_work: "",
    hard_costs_min: "1000",
    hard_costs_max: "5000",
    soft_costs_min: "500",
    soft_costs_max: "2000",
    contract_type: "Lump Sum",
    bim_file_name: "",
    permit_numbers: [
      { permit_type: "Building Permits", id: "", pdf_name: "" }
    ],
    milestones: [
      {
        milestone_title: "",
        milestone_description: "",
        milestone_start_date: today,
        milestone_end_date: today,
      }
    ],
    start_date: today,
    end_date: today,
    currency: "USD",
  });

  const updateForm = (updates: Partial<typeof form>) => {
    setForm(prev => ({ ...prev, ...updates }));
    setFieldErrors({}); 
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (form.project_name.length < 10) errors.project_name = "Project name must be at least 10 characters.";
    if (!form.city) errors.city = "City is required.";
    if (!form.site_address) errors.site_address = "Site Address is required.";
    
    if (parseFloat(form.hard_costs_min) > parseFloat(form.hard_costs_max)) {
        errors.hard_costs = "Lower bound must be less than upper bound.";
    }

    form.milestones.forEach((m, i) => {
      if (!m.milestone_title) errors[`milestone_${i}_title`] = `Milestone ${i+1} title is required.`;
    });

    form.permit_numbers.forEach((p, i) => {
      if (!p.id) errors[`permit_${i}_id`] = `Permit ${i+1} ID is required.`;
    });

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      setGeneralError("Please fix the highlighted errors.");
      return;
    }
    
    setLoading(true);
    setGeneralError("");

    try {
      const token = await getToken();
      if (!token) {
        throw new Error("Session expired. Please log in again.");
      }

      const toNum = (val: any) => isNaN(parseFloat(val)) ? 0 : parseFloat(val);

      const payload = {
        project_name: form.project_name,
        site_address: form.site_address, 
        project_type: form.project_type,
        scope_of_work: form.scope_of_work,
        city: form.city,
        country: form.country,
        start_date: form.start_date, 
        completion_date: form.end_date,
        hard_costs: `[${toNum(form.hard_costs_min)}, ${toNum(form.hard_costs_max)}]`,
        soft_costs: `[${toNum(form.soft_costs_min)}, ${toNum(form.soft_costs_max)}]`,
        currency: "USD", 
        project_status: "Active",
        clerk_user_id: user?.id, // Sent for backward compatibility, backend uses Token instead
        permit_numbers: form.permit_numbers.map(p => ({
            permit_type: p.permit_type,
            id: p.id,
            pdf: p.pdf_name || null
        })), 
        bim_model: form.bim_file_name ? [form.bim_file_name] : [],
        milestones: form.milestones,
        contract_types: form.contract_type
      };

      const result = await createProject(payload, token);

      if (result.success) {
        router.push(`/projects/${result.data.project_uuid}`);
        router.refresh();
      } else {
        throw new Error(result.error || "Failed to save project");
      }
    } catch (err: any) {
      console.error("Submission Error:", err);
      setGeneralError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) return <div className="p-20 text-center font-bold">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1264px] bg-white rounded-[16px] border border-[#DFE4EA] p-10 shadow-sm">
          {generalError && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-bold border-l-4 border-red-500">
              {generalError}
            </div>
          )}
          
          <div className="mb-8">
            <h1 className="text-[24px] font-bold text-[#0B2D72]">Create Project</h1>
            <p className="text-[14px] text-[#8F8F8F]">Fill in all sections to successfully validate your project.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <BIMUpload form={form} updateForm={updateForm} />
              <IdentityForm form={form} updateForm={updateForm} errors={fieldErrors} />
            </div>
            <FinancialLegal form={form} updateForm={updateForm} errors={fieldErrors} />
          </div>

          <SchedulingForm form={form} updateForm={updateForm} errors={fieldErrors} />

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-16 pb-10">
            <button 
              onClick={handleSubmit} 
              disabled={loading} 
              className="flex items-center justify-center gap-2 w-[404px] h-[42px] bg-[#0B2D72] text-white rounded-[8px] text-[14px] font-medium transition-all hover:bg-[#09245a] active:scale-95 disabled:opacity-50 shadow-md"
            >
              {loading ? "Creating..." : "Save Project"}
            </button>

            <button 
              onClick={() => router.push('/projects')} 
              className="flex items-center justify-center w-[404px] h-[42px] bg-white text-[#0B2D72] border border-[#0B2D72] rounded-[8px] text-[14px] font-medium transition-all hover:bg-gray-50 active:scale-95"
            >
              Cancel
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}