import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-6 pb-16">
      <div className="w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <section className="flex flex-col justify-between gap-8 bg-slate-950 p-8 text-white sm:p-10 lg:p-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">Create account</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Start with a new Clerk profile.</h1>
            <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              This is the frontend registration flow. If later you need profile data, permissions, or API access, that is
              when a backend becomes necessary.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold">Account creation</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Clerk handles the sign-up form, validation, and session setup.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold">Return path</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Successful sign-up sends the user back to the homepage.</p>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] p-6 sm:p-10 lg:p-12">
          <SignUp
            routing="path"
            path="/sign-up"
            forceRedirectUrl="/"
            signInUrl="/sign-in"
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