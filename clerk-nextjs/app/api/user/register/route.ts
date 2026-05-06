import { NextResponse } from 'next/server'
import type { UserRegisterPayload } from '@/app/lib/services/userService'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://127.0.0.1:8003'
const BACKEND_INTERNAL_SECRET = process.env.BACKEND_INTERNAL_SECRET
type BackendRegisterPayload = {
  first_name: string
  middle_name: string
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

  try {
    const firstName = payload.firstName?.trim()
    const lastName = payload.lastName?.trim()
    const email = payload.email?.trim()
    const middleName = payload.middleName?.trim() || firstName

    if (!firstName || !lastName || !email) {
      return NextResponse.json({ message: 'Missing required user fields.' }, { status: 400 })
    }

    const backendPayload: BackendRegisterPayload = {
      first_name: firstName,
      middle_name: middleName,
      last_name: lastName,
      email,
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }

    if (BACKEND_INTERNAL_SECRET) {
      headers['x-internal-secret'] = BACKEND_INTERNAL_SECRET
    }
    if (payload.clerk_user_id?.trim()) {
      headers['X-Clerk-User-Id'] = payload.clerk_user_id.trim()
    }
    if (payload.token?.trim()) {
      headers.Authorization = `Bearer ${payload.token.trim()}`
    }

    const backendResponse = await fetch(`${BACKEND_URL}/user/register`, {
      method: 'POST',
      headers,
      body: JSON.stringify(backendPayload),
      cache: 'no-store',
    })

    const text = await backendResponse.text()

    if (!backendResponse.ok) {
      return NextResponse.json(
        {
          message: text || `Backend register failed (${backendResponse.status})`,
        },
        { status: backendResponse.status }
      )
    }

    try {
      const json = text ? (JSON.parse(text) as unknown) : {}
      return NextResponse.json(json, { status: 200 })
    } catch {
      return NextResponse.json({ message: 'Backend returned non-JSON response.' }, { status: 502 })
    }
  } catch {
    return NextResponse.json(
      {
        message: `Unable to reach backend at ${BACKEND_URL}. Ensure the API server is running.`,
      },
      { status: 502 }
    )
  }
}
