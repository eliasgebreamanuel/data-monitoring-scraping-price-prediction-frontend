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
  const [message, setMessage] = useState("");
  const [createdProjectId, setCreatedProjectId] = useState("");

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
    permit_pdf_file: null as File | null,
    bim_file_name: "",
    bim_file: null as File | null,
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
    setMessage("");

    try {
      const toNum = (val: any) => {
          const n = parseFloat(val);
          return isNaN(n) ? 0 : n;
      };
      const today = new Date().toISOString().split('T')[0];

      const uploadPermitPdf = async (): Promise<string | null> => {
        if (!form.permit_pdf_file) {
          return null;
        }

        const permitFormData = new FormData();
        permitFormData.append('file', form.permit_pdf_file);
        permitFormData.append('permit_id', form.permit_id || 'TBD');
        permitFormData.append('permit_type', form.permit_type || 'Building Permits');
        permitFormData.append('project_name', form.project_name || 'New Project');

        const permitRes = await fetch(`${process.env.NEXT_PUBLIC_PROJECT_API}/projects/permit/upload`, {
          method: 'POST',
          body: permitFormData,
        });

        const permitResult = await permitRes.json();
        if (!permitRes.ok) {
          throw new Error(permitResult?.detail || permitResult?.error || 'Failed to upload permit PDF');
        }

        return permitResult?.data?.url || null;
      };

      const uploadBimAndDownloadReports = async (projectUuid: string) => {
        if (!form.bim_file) return;

        const formData = new FormData();
        formData.append('file', form.bim_file);

        const headers: HeadersInit = {
          'x-project-uuid': projectUuid,
        };

        if (form.project_name?.trim()) headers['x-project-name'] = form.project_name.trim();

        const baseUrl = `${process.env.NEXT_PUBLIC_BIM_API}/bim/qa/check-and-generate`;
        let bimRes = await fetch(baseUrl, {
          method: 'POST',
          headers,
          body: formData,
        });
        if (bimRes.status === 405) {
          bimRes = await fetch(`${baseUrl}/`, {
            method: 'POST',
            headers,
            body: formData,
          });
        }

        const rawHeader = bimRes.headers.get('X-Response-JSON');
        if (rawHeader) {
          try {
            const parsed = JSON.parse(rawHeader);
            setMessage(parsed?.message || 'BIM response metadata received.');
          } catch {
            setMessage(rawHeader);
          }
        }

        if (!bimRes.ok) {
          const text = await bimRes.text();
          throw new Error(text || `BIM upload failed (${bimRes.status}) at ${bimRes.url}.`);
        }

        // Do not auto-download response. Backend persists report links for project
        // when project UUID header is provided. The UI will fetch those links
        // from the ReportsGrid after navigating to project details.
        return true;
      };

      if (createdProjectId) {
        await uploadBimAndDownloadReports(createdProjectId);
        router.push(`/projects/${createdProjectId}`);
        return;
      }

      const permitPdfUrl = await uploadPermitPdf();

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
        currency: form.currency || "USD",
        project_status: "Active",
        clerk_user_id: user?.id,
        interior_model_id: null,
        contract_types: form.contract_type,

        // Composite array logic
        permit_numbers: [{
            permit_type: form.permit_type,
            id: form.permit_id || "TBD",
          pdf: permitPdfUrl || null
        }], 
        bim_model: [],
        milestones: [{
            milestone_title: form.milestones_title || "Commencement",
            milestone_description: form.milestone_description || "Initial Setup",
            milestone_start_date: form.start_date,
            milestone_end_date: form.end_date
        }]
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || result.message || "Failed to save project");

      const projectUuid = result?.data?.project_uuid;
      if (!projectUuid) throw new Error("Project created but project UUID is missing.");
      setCreatedProjectId(projectUuid);

      if (form.bim_file) {
        try {
          await uploadBimAndDownloadReports(projectUuid);
        } catch (bimErr: any) {
          throw new Error(
            `${bimErr?.message || "BIM upload failed."} Project was created with ID: ${projectUuid}. Click Save Project again to retry BIM upload.`
          );
        }
      }

      router.push(`/projects/${projectUuid}`);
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
          {message && <div className="mb-6 p-4 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-sm font-bold">{message}</div>}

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
