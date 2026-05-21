"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { getProject, updateProject } from "@/app/lib/projectApi";
import Sidebar from "@/app/components/SideBar";
import EditHeader from "@/app/components/project-edit/EditHeader";
import IdentityForm from "@/app/components/project-edit/IdentityForm";
import FilesAndIDs from "@/app/components/project-edit/FilesAndIDs";
import SchedulingForm from "@/app/components/project-edit/SchedulingForm";

export default function ProjectEditPage({ params }: { params: Promise<{ id: string }> }) {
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
          const d = res.data;

          const splitRange = (val: string) => val?.replace(/[\[\]]/g, '').split(',') || ["0", "0"];
          const hCosts = splitRange(d.hard_costs);
          const sCosts = splitRange(d.soft_costs);

          const milestonesArray = Array.isArray(d.milestones) ? d.milestones : [];

          setForm({
            ...d,
            hard_costs_min: hCosts[0]?.trim(),
            hard_costs_max: hCosts[1]?.trim(),
            soft_costs_min: sCosts[0]?.trim(),
            soft_costs_max: sCosts[1]?.trim(),
            permit_numbers: Array.isArray(d.permit_numbers) && d.permit_numbers.length > 0
              ? d.permit_numbers.map((p: any) => ({
                  permit_type: p?.permit_type || "Building Permits",
                  id: p?.id || "",
                  pdf_name: p?.pdf || "",
                }))
              : [{ permit_type: "Building Permits", id: "", pdf_name: "" }],
            milestones: milestonesArray,
          });
        } else {
          setError("Project not found");
        }
      } catch (err) {
        setError("Load failed");
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const payload = {
        project_name: form.project_name,
        site_address: form.site_address,
        project_type: form.project_type,
        scope_of_work: form.scope_of_work,
        city: form.city,
        country: form.country,
        start_date: form.start_date,
        completion_date: form.completion_date || form.end_date,

        hard_costs: `[${form.hard_costs_min}, ${form.hard_costs_max}]`,
        soft_costs: `[${form.soft_costs_min}, ${form.soft_costs_max}]`,

        permit_numbers: (Array.isArray(form.permit_numbers) ? form.permit_numbers : []).map((p: any) => ({
          permit_type: p?.permit_type || "Building Permits",
          id: p?.id || "",
          pdf: p?.pdf_name || null,
        })),

        // ✅ Send the full milestones array (no longer using single fields)
        milestones: form.milestones,

        interior_model_id: form.interior_model_id || null,
        contract_types: form.contract_type || form.contract_types
      };

      const res = await updateProject(id, payload);
      if (res.success) {
        router.push(`/projects/${id}`);
        router.refresh();
      } else {
        throw new Error(res.error || "Save failed");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const updateForm = (updates: any) => setForm((prev: any) => ({ ...prev, ...updates }));

  if (loading) return <div className="p-20 text-center font-bold text-slate-400">Loading Data...</div>;

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <EditHeader onSave={handleSave} onCancel={() => router.push(`/projects/${id}`)} saving={saving} />

          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-8 shadow-sm mt-8">
            {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-bold">{error}</div>}

            <div className="flex gap-[60px] items-start">
              <IdentityForm form={form} updateForm={updateForm} />
              <FilesAndIDs form={form} updateForm={updateForm} />
            </div>

            <SchedulingForm form={form} updateForm={updateForm} />
          </div>
        </div>
      </main>
    </div>
  );
}
