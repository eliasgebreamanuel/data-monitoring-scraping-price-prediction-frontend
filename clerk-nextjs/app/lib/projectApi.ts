const PROJECT_BASE_URL = process.env.NEXT_PUBLIC_PROJECT_API;
const USER_BASE_URL = process.env.NEXT_PUBLIC_USER_API;

export async function getProjects() {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    const text = await res.text();
    console.error("Backend Error:", text);
    throw new Error(`Server Error: ${res.status} - ${text}`);
  }
  
  return res.json();
}

export async function getUserByClerkId(clerkId: string) {
  // Fixed hardcoded URL using environment variable
  const res = await fetch(`${USER_BASE_URL}/user/clerk/${clerkId}`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    console.error(`User with Clerk ID ${clerkId} not found or server error.`);
    return null;
  }
  return res.json();
}

export async function getProject(id: string) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/${id}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch project: ${res.status} ${text}`);
  }

  return res.json();
}

export async function createProject(data: any) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  // Fixed: Now checking res.ok to prevent swallowing errors
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Create Project Error:", errorText);
    throw new Error(`Failed to create project: ${res.status} ${errorText}`);
  }

  return res.json();
}

export async function updateProject(id: string, data: any) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  // Fixed: Now checking res.ok to prevent swallowing errors
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Update Project Error:", errorText);
    throw new Error(`Failed to update project: ${res.status} ${errorText}`);
  }

  return res.json();
}