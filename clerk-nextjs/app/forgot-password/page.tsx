'use client'

import LeftSide from '@/app/components/sign-in/LeftSide'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'
import { useSignIn } from '@clerk/nextjs'

function getClerkError(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'errors' in error) {
    const errors = (error as { errors?: Array<{ longMessage?: string; message?: string }> }).errors
    const firstError = errors?.[0]
    if (firstError?.longMessage) return firstError.longMessage
    if (firstError?.message) return firstError.message
  }
  return 'Unable to continue. Please try again.'
}

export default function ForgotPasswordPage() {
  const { signIn, fetchStatus } = useSignIn()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [error, setError] = useState('')

  const onRequestCode = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!signIn) return

    setError('')
    setIsSubmitting(true)
    try {
      const createResult = await signIn.create({ identifier: email.trim() })

      if (createResult.error) {
        setError(getClerkError(createResult.error))
        return
      }

      const sendCodeResult = await signIn.resetPasswordEmailCode.sendCode()
      if (sendCodeResult.error) {
        setError(getClerkError(sendCodeResult.error))
        return
      }

      setIsCodeSent(true)
    } catch (err: unknown) {
      setError(getClerkError(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  const onResetPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!signIn) return

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    setIsSubmitting(true)
    try {
      const verifyResult = await signIn.resetPasswordEmailCode.verifyCode({
        code: code.trim(),
      })
      if (verifyResult.error) {
        setError(getClerkError(verifyResult.error))
        return
      }

      const submitPasswordResult = await signIn.resetPasswordEmailCode.submitPassword({
        password: newPassword,
      })
      if (submitPasswordResult.error) {
        setError(getClerkError(submitPasswordResult.error))
        return
      }

      const finalizeResult = await signIn.finalize()
      if (finalizeResult.error) {
        setError(getClerkError(finalizeResult.error))
        return
      }

      router.push('/sign-in')
    } catch (err: unknown) {
      setError(getClerkError(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen w-full flex-col lg:flex-row bg-white">
      <LeftSide />

      <section className="flex min-h-screen flex-1 flex-col items-center justify-center bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] py-12">
        <div className="w-full max-w-6xl px-6 lg:grid lg:grid-cols-[1fr]">
          <div className="mx-auto w-full max-w-[404px]">
            <h1 className="font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
              Forgot Password
            </h1>
            <p className="mt-2 font-['Inter'] text-[12px] text-sm text-[#637381]">
              {!isCodeSent
                ? "We have sent a verification code. Please check your 'Spam' or 'Junk' folder. If nothing arrives within 2 minutes."
                : 'Enter the code from your email and set a new password.'}
            </p>

            {!isCodeSent ? (
              <form className="mt-8 flex flex-col gap-6" onSubmit={onRequestCode}>
              <div className="flex flex-col gap-[5px]">
                <label
                  htmlFor="email"
                  className="font-['Inter'] text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                >
                  Email <span className="text-[#F23030]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="placeholder"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-[45px] rounded-[6px] border border-[#DFE4EA] bg-white px-5 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] focus:border-[#1E293B] focus:outline-none"
                />
              </div>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <button
                type="submit"
                disabled={isSubmitting || fetchStatus === 'fetching'}
                className="rounded-[8px] bg-[#1E293B] px-6 py-3 text-[16px] font-medium text-white transition hover:bg-[#334155] disabled:opacity-60"
              >
                {isSubmitting ? 'Sending code...' : 'Send verification code'}
              </button>
              </form>
            ) : (
              <form className="mt-8 flex flex-col gap-5" onSubmit={onResetPassword}>
              <div className="flex flex-col gap-[5px]">
                <label
                  htmlFor="code"
                  className="font-['Inter'] text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                >
                  Verification Code <span className="text-[#F23030]">*</span>
                </label>
                <input
                  id="code"
                  placeholder="Enter code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  className="h-[45px] rounded-[6px] border border-[#DFE4EA] bg-white px-5 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] focus:border-[#1E293B] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[5px]">
                <label
                  htmlFor="newPassword"
                  className="font-['Inter'] text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                >
                  New Password <span className="text-[#F23030]">*</span>
                </label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="h-[45px] rounded-[6px] border border-[#DFE4EA] bg-white px-5 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] focus:border-[#1E293B] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[5px]">
                <label
                  htmlFor="confirmPassword"
                  className="font-['Inter'] text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                >
                  Confirm Password <span className="text-[#F23030]">*</span>
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-[45px] rounded-[6px] border border-[#DFE4EA] bg-white px-5 text-[14px] text-[#1E293B] placeholder:text-[#8899A8] focus:border-[#1E293B] focus:outline-none"
                />
              </div>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <button
                type="submit"
                disabled={isSubmitting || fetchStatus === 'fetching'}
                className="rounded-[8px] bg-[#1E293B] px-6 py-3 text-[16px] font-medium text-white transition hover:bg-[#334155] disabled:opacity-60"
              >
                {isSubmitting ? 'Resetting password...' : 'Reset password'}
              </button>
              </form>
            )}

            <p className="mt-6 text-center font-['Inter'] text-[12px] text-[#637381]">
              If this email is registered, you will receive instructions shortly.
            </p>

            <div className="mt-3 text-center">
              <Link href="/sign-in" className="font-['Inter'] text-[12px] font-medium text-[#2D68F8] hover:underline">
                Back to sign in
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
