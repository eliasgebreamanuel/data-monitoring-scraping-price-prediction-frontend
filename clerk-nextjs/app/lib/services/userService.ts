export type UserRegisterPayload = {
  firstName: string
  middleName?: string
  lastName: string
  email: string
  clerk_user_id: string
  token: string
}

type RegisterUserResponse = {
  user_uuid: string
}

export async function registerUser(payload: UserRegisterPayload): Promise<RegisterUserResponse> {
  const response = await fetch('/api/user/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message =
      body && typeof body === 'object' && 'message' in body && typeof body.message === 'string'
        ? body.message
        : `Register request failed (${response.status})`
    throw new Error(message)
  }

  return response.json() as Promise<RegisterUserResponse>
}
