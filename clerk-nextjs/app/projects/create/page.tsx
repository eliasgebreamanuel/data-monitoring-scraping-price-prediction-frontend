"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateProject() {
  const router = useRouter();

  const OWNER_UUID = "005866a3-cc07-4f89-aed2-13930d8c87ad";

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
    project_status: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


const handleSubmit = async (e: any) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const payload = {
      ...form,
      owner_uuid: OWNER_UUID,
      hard_costs: Number(form.hard_costs),
      soft_costs: Number(form.soft_costs),
      permit_numbers: form.permit_numbers
        .split(",")
        .map((p) => p.trim()),
    };

    console.log(" SUBMIT PAYLOAD:", payload);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await res.json();

    console.log("RESPONSE:", data);

    if (!data.success) {
      throw new Error(data.error || "Failed to create project");
    }

    const newProjectId = data.data?.project_uuid;

    console.log("Created Project ID:", newProjectId);

    if (!newProjectId) {
      throw new Error("Project created but no ID returned");
    }

    // 🔥 REDIRECT TO DETAIL PAGE
    router.push(`/projects/${newProjectId}`);

  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <div style={{ padding: 20 }}>
      <h1>Create Project</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          name="project_name"
          placeholder="Project Name"
          onChange={handleChange}
        />
        <br />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />
        <br />

        <input
          name="project_type"
          placeholder="Project Type"
          onChange={handleChange}
        />
        <br />

        <input
          name="scope_of_work"
          placeholder="Scope of Work"
          onChange={handleChange}
        />
        <br />

        <input
          name="hard_costs"
          type="number"
          placeholder="Hard Costs"
          onChange={handleChange}
        />
        <br />

        <input
          name="soft_costs"
          type="number"
          placeholder="Soft Costs"
          onChange={handleChange}
        />
        <br />

        <input
          name="permit_numbers"
          placeholder="Permit Numbers (comma separated)"
          onChange={handleChange}
        />
        <br />

        <input
          name="contract_type"
          placeholder="Contract Type"
          onChange={handleChange}
        />
        <br />

        <input
          name="start_date"
          type="date"
          onChange={handleChange}
        />
        <br />

        <input
          name="milestones_title"
          placeholder="Milestone Title"
          onChange={handleChange}
        />
        <br />

        <input
          name="milestone_description"
          placeholder="Milestone Description"
          onChange={handleChange}
        />
        <br />

        <input
          name="milestone_start_date"
          type="date"
          onChange={handleChange}
        />
        <br />

        <input
          name="milestone_end_date"
          type="date"
          onChange={handleChange}
        />
        <br />

        <input
          name="completion_date"
          type="date"
          onChange={handleChange}
        />
        <br />

        <input
          name="final_occupancy_date"
          type="date"
          onChange={handleChange}
        />
        <br />

        <input
          name="currency"
          placeholder="Currency"
          onChange={handleChange}
        />
        <br />

        <input
          name="project_status"
          placeholder="Status"
          onChange={handleChange}
        />
        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Project"}
        </button>
      </form>
    </div>
  );
}