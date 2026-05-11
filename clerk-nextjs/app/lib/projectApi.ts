const BASE_URL = process.env.NEXT_PUBLIC_PROJECT_API;

// export async function getProjects() {
//   const res = await fetch(`${BASE_URL}/projects/?limit=20&offset=0`);
//   return res.json();
// }
// lib/projectApi.ts

export async function getProjects() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_PROJECT_API}/projects/`, {
    cache: 'no-store'
  });

  // If the server returns 500, don't try to parse JSON
  if (!res.ok) {
    const text = await res.text();
    console.error("Server Error Response:", text);
    throw new Error(`Server Error: ${res.status} - ${text}`);
  }

  return res.json();
}
// Add this to lib/projectApi.ts

export async function getUserByClerkId(clerkId: string) {
  // Use the API_URL from your .env (http://localhost:8001)
  const res = await fetch(`http://localhost:8001/user/clerk/${clerkId}`, {
    cache: 'no-store'
  });
  
  if (!res.ok) return null;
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


