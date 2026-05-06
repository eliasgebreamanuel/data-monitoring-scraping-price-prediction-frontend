'use client'

import { useUser } from '@clerk/nextjs'
import { useAuth } from '@clerk/nextjs'
import { useEffect } from 'react'
import { registerUser } from '@/app/lib/services/userService'

function splitNameFallback(fullName: string | null | undefined) {
  if (!fullName) {
    return { firstName: '', lastName: '' }
  }

  const tokens = fullName.trim().split(/\s+/)
  if (tokens.length === 0) {
    return { firstName: '', lastName: '' }
  }

  if (tokens.length === 1) {
    return { firstName: tokens[0], lastName: '' }
  }

  return {
    firstName: tokens[0],
    lastName: tokens[tokens.length - 1],
  }
}

export function UserSync() {
  const { isLoaded, isSignedIn, user } = useUser()
  const { getToken } = useAuth()

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !user) {
      return
    }

    const clerkUserId = user.id
    const syncedUsers = JSON.parse(localStorage.getItem('syncedUsers') || '{}') as Record<string, unknown>
    if (syncedUsers[clerkUserId]) {
      return
    }

    const fallbackName = splitNameFallback(user.fullName)
    const firstName = user.firstName ?? fallbackName.firstName
    const lastName = user.lastName ?? fallbackName.lastName
    const middleNameRaw = user.unsafeMetadata?.middleName
    const middleNameFromMetadata = typeof middleNameRaw === 'string' ? middleNameRaw.trim() : ''
    const middleName = middleNameFromMetadata || firstName
    const email = user.primaryEmailAddress?.emailAddress ?? ''

    void (async () => {
      if (!email || !firstName || !lastName) {
        return
      }

      const token = await getToken()
      if (!token) {
        console.error('Failed to sync user to backend: missing Clerk session token')
        return
      }

      registerUser({
        firstName,
        middleName,
        lastName,
        email,
        clerk_user_id: clerkUserId,
        token,
      })
        .then((response) => {
          syncedUsers[clerkUserId] = {
            timestamp: new Date().toISOString(),
            userUuid: response.user_uuid,
          }
          localStorage.setItem('syncedUsers', JSON.stringify(syncedUsers))
        })
        .catch((error: unknown) => {
          const message = error instanceof Error ? error.message : 'Unknown sync error'
          console.error('Failed to sync user to backend:', message)
        })
    })()
  }, [isLoaded, isSignedIn, user, getToken])

  return null
}
