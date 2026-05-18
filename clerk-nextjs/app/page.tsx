'use client'

import Link from 'next/link'
import { Show, UserButton, useClerk } from '@clerk/nextjs'

export default function Home() {
  const { signOut } = useClerk()

  return (
    <div className="relative isolate overflow-hidden px-6 pb-16 pt-10 sm:px-8 lg:px-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(148,163,184,0.28),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(15,23,42,0.14),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#eef2ff_45%,_#f8fafc_100%)]" />
      <main className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl flex-col justify-center gap-10 lg:flex-row lg:items-center lg:gap-16">
        <section className="max-w-2xl space-y-6">
          <div className="inline-flex rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 shadow-sm backdrop-blur">
            Frontend auth flow
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Login and registration, already wired to Clerk.
          </h1>
          <p className="max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            This page is the entry point for the sign-in and sign-up experience. Users can create an account, log in,
            and return to the app without needing a custom backend for the basic auth flow.
          </p>
          <Show when="signed-out">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-400"
              >
                Create account
              </Link>
            </div>
          </Show>
          <Show when="signed-in">
            <div className="flex flex-col gap-4 rounded-3xl border border-emerald-200 bg-emerald-50/80 p-6 shadow-sm backdrop-blur-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">Signed in</p>
              <p className="text-base leading-7 text-emerald-950">
                You can keep this landing page as a public entry point, or redirect signed-in users to a dashboard later.
              </p>
              <div className="flex items-center gap-4">
                <UserButton />
                <span className="text-sm text-emerald-800">Account menu</span>
              </div>
              <button
                type="button"
                onClick={() => signOut({ redirectUrl: '/' })}
                className="inline-flex w-fit items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Sign out
              </button>
            </div>
          </Show>
        </section>

        <aside className="w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur md:p-8">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">What this covers</p>
              <h2 className="text-2xl font-semibold text-slate-950">Frontend-only auth checklist</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Login</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Users sign in through Clerk and return to the app.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Registration</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">New accounts are created with Clerk’s sign-up UI.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Session state</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Signed-in and signed-out views are handled in the frontend.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">Backend later</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Only add a backend if you need custom data or protected APIs.</p>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  )
}
