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

async function handleResponse(res: Response) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API Error: ${res.status} - ${text}`);
  }
  return res.json();
}

export async function getProjects(token: string) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/`, {
    headers: { "Authorization": `Bearer ${token}` },
    cache: 'no-store'
  });
  return handleResponse(res);
}

export async function getUserByClerkId(clerkId: string, token: string) {
  const res = await fetch(`${USER_BASE_URL}/user/clerk/${clerkId}`, {
    headers: { "Authorization": `Bearer ${token}` },
    cache: 'no-store'
  });
  return handleResponse(res);
}

export async function getProject(id: string, token: string) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/${id}`, {
    headers: { "Authorization": `Bearer ${token}` },
    cache: 'no-store'
  });
  return handleResponse(res);
}

export async function createProject(data: any, token: string) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/`, {
    method: "POST",
    headers: { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json" 
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateProject(id: string, data: any, token: string) {
  const res = await fetch(`${PROJECT_BASE_URL}/projects/${id}`, {
    method: "PUT",
    headers: { 
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json" 
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}
