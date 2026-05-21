"use client";
import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { getProject, updateProject } from "@/app/lib/projectApi";
import Sidebar from "@/app/components/SideBar";
import EditHeader from "@/app/components/project-edit/EditHeader";
import IdentityForm from "@/app/components/project-edit/IdentityForm";
import FilesAndIDs from "@/app/components/project-edit/FilesAndIDs";
import SchedulingForm from "@/app/components/project-edit/SchedulingForm";
import StatusTracker from "@/app/components/project-detail/StatusTracker";

export default function ProjectEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const { getToken } = useAuth();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    async function loadProject() {
      try {
        const token = await getToken();
        if (!token) {
          setError("Session expired. Please sign in again.");
          return;
        }

        const res = await getProject(id, token);
        if (res.success) {
          const d = res.data;
          
          const splitRange = (val: string) => {
            if (!val) return ["0", "0"];
            return val.replace(/[\[\]]/g, '').split(',').map(s => s.trim());
          };
          const hCosts = splitRange(d.hard_costs);
          const sCosts = splitRange(d.soft_costs);

          let milestonesArray: any[] = [];
          if (typeof d.milestones === 'string' && d.milestones.length > 5) {
            const matches = d.milestones.match(/\(([^)]+)\)/g);
            if (matches) {
              milestonesArray = matches.map((m: string) => {
                const clean = m.replace(/[()"]/g, '').replace(/\\/g, '');
                const parts = clean.split(',');
                return {
                  milestone_title: parts[0] || "",
                  milestone_description: parts[1] || "",
                  milestone_start_date: parts[2] || "",
                  milestone_end_date: parts[3] || "",
                };
              });
            }
          } else if (Array.isArray(d.milestones)) {
            milestonesArray = d.milestones;
          }

          setForm({
            ...d,
            hard_costs_min: hCosts[0],
            hard_costs_max: hCosts[1],
            soft_costs_min: sCosts[0],
            soft_costs_max: sCosts[1],
            permit_type: d.permit_numbers?.[0]?.permit_type || "Building Permits",
            permit_id: d.permit_numbers?.[0]?.id || "",
            permit_pdf_name: d.permit_numbers?.[0]?.pdf || "",
            milestones: milestonesArray, 
          });
        } else {
          setError("Project not found");
        }
      } catch (err) {
        setError("Failed to load project data");
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id, getToken]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      const token = await getToken();
      if (!token) throw new Error("Unauthorized: No session token");

      const payload = {
        ...form,
        hard_costs: `[${form.hard_costs_min}, ${form.hard_costs_max}]`,
        soft_costs: `[${form.soft_costs_min}, ${form.soft_costs_max}]`,
        permit_numbers: [{
          permit_type: form.permit_type,
          id: form.permit_id,
          pdf: form.permit_pdf_name || null
        }],
        completion_date: form.completion_date || form.end_date,
      };

      const res = await updateProject(id, payload, token);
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

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-[#FAFDFF]">
       <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#0B2D72]"></div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <EditHeader onSave={handleSave} onCancel={() => router.push(`/projects/${id}`)} saving={saving} />

          <div className="mt-8">
            <StatusTracker project={form} />
          </div>

          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-10 shadow-sm mt-8">
            {error && (
              <div className="mb-6 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-bold">
                {error}
              </div>
            )}

            <div className="flex flex-col lg:flex-row gap-[60px] items-start">
              <div className="flex-1 w-full">
                <IdentityForm form={form} updateForm={updateForm} errors={fieldErrors} />
              </div>
              <div className="flex-1 w-full">
                <FilesAndIDs form={form} updateForm={updateForm} errors={fieldErrors} />
              </div>
            </div>

            <SchedulingForm form={form} updateForm={updateForm} errors={fieldErrors} />
          </div>
        </div>
      </main>
    </div>
  );
}
