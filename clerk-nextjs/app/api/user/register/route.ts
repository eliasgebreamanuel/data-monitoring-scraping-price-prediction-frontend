import { NextResponse } from 'next/server'
import type { UserRegisterPayload } from '@/app/lib/services/userService'

type MicroserviceRegisterPayload = {
  first_name: string
  middle_name?: string
  last_name: string
  email: string
}

export async function POST(request: Request) {
  let payload: UserRegisterPayload

  try {
    payload = (await request.json()) as UserRegisterPayload
  } catch {
    return NextResponse.json({ message: 'Invalid JSON payload.' }, { status: 400 })
  }

  const firstName = payload.firstName?.trim()
  const lastName = payload.lastName?.trim()
  const email = payload.email?.trim()
  const middleName = payload.middleName?.trim()

  if (!firstName || !lastName || !email) {
    return NextResponse.json({ message: 'Missing required user fields.' }, { status: 400 })
  }

  const microservicePayload: MicroserviceRegisterPayload = {
    first_name: firstName,
    ...(middleName && { middle_name: middleName }),
    last_name: lastName,
    email,
  }

  const apiUrl = process.env.NEXT_PUBLIC_USER_API

  if (!apiUrl) {
    return NextResponse.json({ message: 'API_URL is not configured.' }, { status: 500 })
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    if (payload.clerk_user_id?.trim()) {
      headers['X-Clerk-User-Id'] = payload.clerk_user_id.trim()
    }

    if (payload.token?.trim()) {
      headers.Authorization = `Bearer ${payload.token.trim()}`
    }

    const response = await fetch(`${apiUrl}/user/register`, {
      method: 'POST',
      headers,
      body: JSON.stringify(microservicePayload),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { message: errorText || `Backend failed with status ${response.status}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to reach backend API.' },
      { status: 502 }
    )
  }
}
