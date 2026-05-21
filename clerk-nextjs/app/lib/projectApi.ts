const PROJECT_BASE_URL =
  process.env.NEXT_PUBLIC_PROJECT_API || process.env.PROJECT_API_URL || "";
const USER_BASE_URL =
  process.env.NEXT_PUBLIC_USER_API || process.env.USER_API_URL || "";

function ensureBaseUrl(baseUrl: string, keyName: string) {
  if (!baseUrl) {
    throw new Error(
      `Missing API base URL. Set ${keyName} in your environment configuration.`
    );
  }
  return baseUrl.replace(/\/+$/, "");
}

async function safeFetch(input: string, init?: RequestInit) {
  try {
    return await fetch(input, init);
  } catch (error: any) {
    throw new Error(
      `Network request failed for ${input}. Verify backend is running and reachable. Original error: ${error?.message || "unknown error"}`
    );
  }
}

export async function getProjects() {
  const baseUrl = ensureBaseUrl(PROJECT_BASE_URL, "NEXT_PUBLIC_PROJECT_API");
  const res = await safeFetch(`${baseUrl}/projects/`, {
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
  const baseUrl = ensureBaseUrl(USER_BASE_URL, "NEXT_PUBLIC_USER_API");
  const res = await safeFetch(`${baseUrl}/user/clerk/${clerkId}`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    console.error(`User with Clerk ID ${clerkId} not found or server error.`);
    return null;
  }
  return res.json();
}

export async function getProject(id: string) {
  const baseUrl = ensureBaseUrl(PROJECT_BASE_URL, "NEXT_PUBLIC_PROJECT_API");
  const res = await safeFetch(`${baseUrl}/projects/${id}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch project: ${res.status} ${text}`);
  }

  return res.json();
}

export async function createProject(data: any) {
  const baseUrl = ensureBaseUrl(PROJECT_BASE_URL, "NEXT_PUBLIC_PROJECT_API");
  const res = await safeFetch(`${baseUrl}/projects/`, {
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
  const baseUrl = ensureBaseUrl(PROJECT_BASE_URL, "NEXT_PUBLIC_PROJECT_API");
  const res = await safeFetch(`${baseUrl}/projects/${id}`, {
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
