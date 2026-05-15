"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { getProject, updateProject } from "@/app/lib/projectApi";
import Sidebar from "@/app/components/SideBar";
import EditHeader from "@/app/components/project-edit/EditHeader";
import StatusTracker from "@/app/components/project-detail/StatusTracker";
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

  const updateForm = (updates: Partial<any>) => {
    setForm((prev: any) => ({ ...prev, ...updates }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      const payload = {
        ...form,
        hard_costs: Number(form.hard_costs),
        soft_costs: Number(form.soft_costs),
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

  if (loading) return <div className="p-20 text-center">Loading project data...</div>;
  if (!form) return <div className="p-20 text-center text-red-500 font-bold">{error}</div>;

  return (
    <div className="flex min-h-screen bg-[#FAFDFF]">
      <Sidebar />
      <main className="ml-[223px] flex-1 p-10">
        <div className="mx-auto max-w-[1153px]">
          <EditHeader 
            onSave={handleSave} 
            onCancel={() => router.push(`/projects/${id}`)} 
            saving={saving} 
          />

          <StatusTracker project={form} />
          
          <div className="bg-white rounded-2xl border border-[#DFE4EA] p-8 shadow-sm">
             {error && <p className="mb-4 text-red-500 text-sm">{error}</p>}
             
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