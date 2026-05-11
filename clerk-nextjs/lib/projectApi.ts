const BASE_URL = process.env.NEXT_PUBLIC_PROJECT_API;

export async function getProjects() {
  const res = await fetch(`${BASE_URL}/projects/?limit=20&offset=0`);
  return res.json();
}


export async function getProject(id: string) {
  console.log("➡️ Fetching project with ID:", id);

  const url = `${process.env.NEXT_PUBLIC_PROJECT_API}/projects/${id}`;
  console.log("🌐 Request URL:", url);

  const res = await fetch(url);

  const data = await res.json();

  console.log("Raw API response:", data);

  return data;
}

export async function createProject(data: any) {
  const res = await fetch(`${BASE_URL}/projects/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateProject(id: string, data: any) {
  const res = await fetch(`${BASE_URL}/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}


