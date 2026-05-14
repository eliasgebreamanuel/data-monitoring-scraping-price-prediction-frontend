// 'use client'

import LeftSide from "@/app/components/sign-in/LeftSide";
import RightSide from "@/app/components/sign-in/RightSide";

// import Link from 'next/link'
// import { FormEvent, useState } from 'react'
// import { useClerk } from '@clerk/nextjs'
// import { useSignUp } from '@clerk/nextjs/legacy'

// type FormValues = {
//   firstName: string
//   middleName: string
//   lastName: string
//   email: string
//   password: string
//   confirmPassword: string
// }

// const EMPTY_FORM: FormValues = {
//   firstName: '',
//   middleName: '',
//   lastName: '',
//   email: '',
//   password: '',
//   confirmPassword: '',
// }

// function extractClerkError(error: unknown): string {
//   if (typeof error === 'object' && error !== null && 'errors' in error) {
//     const errors = (error as { errors?: Array<{ longMessage?: string; message?: string }> }).errors
//     const firstError = errors?.[0]
//     if (firstError?.longMessage) return firstError.longMessage
//     if (firstError?.message) return firstError.message
//   }
//   return 'Unable to create account. Please try again.'
// }

// export default function SignUpPage() {
//   const { isLoaded, signUp } = useSignUp()
//   const { setActive } = useClerk()
//   const [form, setForm] = useState<FormValues>(EMPTY_FORM)
//   const [verificationCode, setVerificationCode] = useState('')
//   const [isVerifying, setIsVerifying] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [error, setError] = useState('')

//   const onCreateAccount = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()
//     if (!isLoaded || !signUp || !setActive) {
//       setError('Authentication is still loading. Please try again in a moment.')
//       return
//     }

//     const firstName = form.firstName.trim()
//     const middleName = form.middleName.trim()
//     const lastName = form.lastName.trim()
//     const email = form.email.trim()

//     if (!firstName || !lastName || !email || !form.password || !form.confirmPassword) {
//       setError('All fields are required.')
//       return
//     }
//     if (form.password !== form.confirmPassword) {
//       setError('Password and confirm password must match.')
//       return
//     }

//     setError('')
//     setIsSubmitting(true)
//     try {
//       const result = await signUp.create({
//         firstName,
//         lastName,
//         emailAddress: email,
//         password: form.password,
//         unsafeMetadata: { middleName },
//       })

//       if (result.status === 'complete' && result.createdSessionId) {
//         await setActive({ session: result.createdSessionId })
//         window.location.href = '/'
//         return
//       }

//       await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
//       setIsVerifying(true)
//     } catch (err: unknown) {
//       setError(extractClerkError(err))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const onVerifyEmail = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()
//     if (!verificationCode.trim()) return
//     if (!isLoaded || !signUp || !setActive) {
//       setError('Authentication is still loading. Please try again in a moment.')
//       return
//     }

//     setError('')
//     setIsSubmitting(true)
//     try {
//       const result = await signUp.attemptEmailAddressVerification({
//         code: verificationCode.trim(),
//       })
//       if (result.status === 'complete' && result.createdSessionId) {
//         await setActive({ session: result.createdSessionId })
//         window.location.href = '/'
//         return
//       }
//       setError('Verification is incomplete. Please try again.')
//     } catch (err: unknown) {
//       setError(extractClerkError(err))
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6 pb-16">
      

//         <section className="flex items-center justify-center bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] p-6 sm:p-10 lg:p-12">
//           <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             {!isVerifying ? (
//               <form className="space-y-4" onSubmit={onCreateAccount}>
//                 <h2 className="text-xl font-semibold text-black">Create account</h2>
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" placeholder="First name" value={form.firstName} onChange={(e) => setForm((prev) => ({ ...prev, firstName: e.target.value }))} />
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" placeholder="Middle name" value={form.middleName} onChange={(e) => setForm((prev) => ({ ...prev, middleName: e.target.value }))} />
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" placeholder="Last name" value={form.lastName} onChange={(e) => setForm((prev) => ({ ...prev, lastName: e.target.value }))} />
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={(e) => setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))} />
//                 <div id="clerk-captcha" />
//                 {error ? <p className="text-sm text-red-600">{error}</p> : null}
//                 <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
//                   {isSubmitting ? 'Creating account...' : 'Create account'}
//                 </button>
//                 {!isLoaded ? <p className="text-xs text-black">Loading authentication...</p> : null}
//                 <p className="text-sm text-black">
//                   Already have an account?{' '}
//                   <Link className="font-semibold text-black underline" href="/sign-in">
//                     Sign in
//                   </Link>
//                 </p>
//               </form>
//             ) : (
//               <form className="space-y-4" onSubmit={onVerifyEmail}>
//                 <h2 className="text-xl font-semibold text-black">Verify email</h2>
//                 <p className="text-sm text-black">Enter the code sent to your email to finish account creation.</p>
//                 <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-black" placeholder="Verification code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
//                 {error ? <p className="text-sm text-red-600">{error}</p> : null}
//                 <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
//                   {isSubmitting ? 'Verifying...' : 'Verify and continue'}
//                 </button>
//                 {!isLoaded ? <p className="text-xs text-black">Loading authentication...</p> : null}
//               </form>
//             )}
//           </div>
//         </section>
//     </div>
//   )
// }


// export default function SignUpPage() {
//   return (
//     // justify-center ensures it looks right on ultra-wide screens
//     <div className="flex min-h-screen w-full items-start justify-center bg-white">
//       <LeftSide />
//       <RightSide />
//     </div>
//   );
// }

export default function SignUpPage() {
  return (
    // min-h-screen makes it at least as tall as the browser window
    // We remove px-6 and py-10 so there are no white gaps at the edges
    <main className="flex min-h-screen w-full flex-col lg:flex-row bg-white">
        <LeftSide />
        <RightSide />
    </main>
  );
}