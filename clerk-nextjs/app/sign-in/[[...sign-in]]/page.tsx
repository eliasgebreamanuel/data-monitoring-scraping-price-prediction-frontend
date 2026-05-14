/*
import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6 pb-16">
      <div className="w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col justify-between gap-8 bg-slate-950 p-8 text-white sm:p-10 lg:p-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">Welcome back</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Sign in to continue.</h1>
            <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              Use the Clerk sign-in form on the right. No backend work is required for this basic authentication flow.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold">Secure sessions</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Clerk manages session creation and sign-out for you.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold">Fast onboarding</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Users can switch to registration from the sign-in screen.</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] p-6 sm:p-10 lg:p-12">
          <SignIn
            routing="path"
            path="/sign-in"
            forceRedirectUrl="/"
            signUpUrl="/sign-up"
            appearance={{
              elements: {
                card: 'shadow-none border border-slate-200',
              },
            }}
          />
        </section>
      </div>
    </div>
  )
}
*/

import LeftSide from "@/app/components/sign-in/LeftSide";
import LoginForm from "@/app/components/sign-in/LoginForm";

export default function SignInPage() {
  return (
    // min-h-screen makes it at least as tall as the browser window
    // We remove px-6 and py-10 so there are no white gaps at the edges
    <main className="flex min-h-screen w-full flex-col lg:flex-row bg-white">
      <LeftSide />
      <LoginForm />
    </main>
  );
}