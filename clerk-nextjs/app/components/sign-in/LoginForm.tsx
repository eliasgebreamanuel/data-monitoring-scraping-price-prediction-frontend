'use client'

import Link from 'next/link'
import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { useUser, useClerk } from '@clerk/nextjs'
import { useSignIn } from '@clerk/nextjs/legacy'

function LoginFormContent() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { isLoaded: isSignInLoaded, signIn } = useSignIn()
  const { setActive } = useClerk()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isSignInLoaded || !signIn || !setActive) {
      setError('Authentication is still initializing. Try again in a moment.')
      return
    }

    setError('')
    setIsSubmitting(true)
    ;(async () => {
      try {
        const result = await signIn.create({ identifier: email.trim(), password })
        if (result.status === 'complete' && result.createdSessionId) {
          await setActive({ session: result.createdSessionId })
          window.location.href = '/'
          return
        }

        setError('Unable to sign in. Additional verification may be required.')
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Sign-in failed'
        setError(message)
      } finally {
        setIsSubmitting(false)
      }
    })()
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAFDFF] px-10">
      <div className="w-full max-w-[404px]">
        {/* Title - Inter 24px 700 */}
        <h1 
          className="mb-8 text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Log In
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          {/* Input Fields Container */}
          <div className="flex flex-col gap-6">
            {/* Email Field */}
            <div className="flex flex-col gap-[5px]">
              <label 
                htmlFor="email" 
                className="flex w-[250px] items-start gap-2.5 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Email <span className="text-[#F23030]">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="Placeholder"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex h-[45px] items-center gap-2.5 self-stretch rounded-[6px] border border-[#DFE4EA] bg-white px-5 py-3 text-[14px] font-normal leading-[20px] tracking-[0.25px] text-[#1E293B] placeholder:text-[#8899A8] focus:outline-none focus:border-[#1E293B]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-[5px]">
              <label 
                htmlFor="password" 
                className="flex w-[250px] items-start gap-2.5 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Password <span className="text-[#F23030]">*</span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Placeholder"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="flex h-[45px] w-full items-center gap-2.5 self-stretch rounded-[6px] border border-[#DFE4EA] bg-white px-5 py-3 pr-12 text-[14px] font-medium leading-[20px] tracking-[0.1px] text-[#1E293B] placeholder:text-[#8899A8] focus:outline-none focus:border-[#1E293B]"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#637381] hover:text-[#1E293B]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={0.667} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={0.667} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-5 w-5 rounded-[4px] border border-[#DFE4EA] bg-white accent-[#1E293B] cursor-pointer"
            />
            <label
              htmlFor="remember"
              className="text-[12px] font-normal leading-[16px] tracking-[0.4px] text-[#637381] cursor-pointer"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2.5 self-stretch rounded-[8px] border border-[#DFE4EA] bg-[#0b2d72] px-[25px] py-3 text-center text-[16px] font-medium leading-[24px] text-white hover:bg-[#334155] transition-colors disabled:opacity-50"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {isSubmitting ? 'Signing in...' : 'Log In'}
          </button>
          {error ? <p className="mt-2 text-sm text-red-600">{error}</p> : null}
        </form>

        {/* Forgot Password Link */}
        <Link
          href="/forgot-password"
          className="mt-4 block self-stretch text-center text-[12px] font-normal leading-[16px] tracking-[0.4px] text-[#2D68F8] hover:underline"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Forgot Password?
        </Link>
      </div>
    </div>
  )
}

export default function LoginForm() {
  const { isLoaded, isSignedIn } = useUser()

  return (
    <section className="flex min-h-screen flex-1 flex-col items-center justify-center bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] py-12">
      <div className="w-full max-w-6xl px-6 lg:grid lg:grid-cols-[1fr]">
        <div className="mx-auto w-full max-w-[404px]">
          {/* Custom styled login form (always available) */}
          <LoginFormContent />
        </div>
      </div>
    </section>
  )
}