'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useSignUp } from '@clerk/nextjs/legacy';
import { useClerk } from '@clerk/nextjs';
import { Eye, EyeOff } from 'lucide-react';

type FormValues = {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const EMPTY_FORM: FormValues = {
  firstName: '',
  middleName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function extractClerkError(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'errors' in error) {
    const errors = (error as { errors?: Array<{ longMessage?: string; message?: string }> }).errors;
    const firstError = errors?.[0];
    if (firstError?.longMessage) return firstError.longMessage;
    if (firstError?.message) return firstError.message;
  }
  return 'Unable to create account. Please try again.';
}

export default function RightSide() {
  const { isLoaded, signUp } = useSignUp();
  const { setActive } = useClerk();

  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onCreateAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isLoaded || !signUp || !setActive) {
      setError('Authentication is still loading. Please try again in a moment.');
      return;
    }

    const firstName = form.firstName.trim();
    const middleName = form.middleName.trim();
    const lastName = form.lastName.trim();
    const email = form.email.trim();

    if (!firstName || !lastName || !email || !form.password || !form.confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Password and confirm password must match.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const result = await signUp.create({
        firstName,
        lastName,
        emailAddress: email,
        password: form.password,
        unsafeMetadata: { middleName },
      });

      if (result.status === 'complete' && result.createdSessionId) {
        await setActive({ session: result.createdSessionId });
        window.location.href = '/';
        return;
      }

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setIsVerifying(true);
    } catch (err: unknown) {
      setError(extractClerkError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const onVerifyEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!verificationCode.trim()) {
      setError('Please enter the verification code.');
      return;
    }
    if (!isLoaded || !signUp || !setActive) {
      setError('Authentication is still loading. Please try again in a moment.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const result = await signUp.attemptEmailAddressVerification({
        code: verificationCode.trim(),
      });

      if (result.status === 'complete' && result.createdSessionId) {
        await setActive({ session: result.createdSessionId });
        window.location.href = '/';
        return;
      }
      setError('Verification incomplete. Please try again.');
    } catch (err: unknown) {
      setError(extractClerkError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const onRegisterWithGoogle = async () => {
    if (!isLoaded || !signUp) {
      setError('Authentication is still loading. Please try again in a moment.');
      return;
    }

    setError('');
    setIsGoogleSubmitting(true);
    try {
      await signUp.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/',
      });
    } catch (err: unknown) {
      setError(extractClerkError(err));
      setIsGoogleSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-screen flex-1 flex-col items-center justify-center bg-[#FAFDFF] py-12">
      <div className="w-full max-w-[404px] px-6 text-[#1E293B]">
        {!isVerifying ? (
          <>
            <h2 className="mb-[32px] font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
              Create Account
            </h2>

            <form className="flex flex-col gap-[8px]" onSubmit={onCreateAccount}>
              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  First Name *
                </label>
                <input
                  required
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Last Name *
                </label>
                <input
                  required
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Middle Name
                </label>
                <input
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.middleName}
                  onChange={(e) => setForm({ ...form, middleName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#111928]">
                  Password *
                </label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                    placeholder="Placeholder"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-[16px] top-[14.5px] text-[#8899A8] hover:text-[#1E293B]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <p className="font-['Inter'] text-[12px] tracking-[0.4px] text-[#8899A8]">
                  Minimum of 8 characters, 1 uppercase...
                </p>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Inter'] text-[14px] font-medium leading-[20px] text-[#111928]">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    required
                    type={showConfirmPassword ? 'text' : 'password'}
                    className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Inter'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                    placeholder="Placeholder"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-[16px] top-[14.5px] text-[#8899A8] hover:text-[#1E293B]"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

              <div className="mt-[12px] flex items-center gap-[10px]">
                <input required type="checkbox" className="h-[20px] w-[20px] rounded-[4px] border-[#DFE4EA]" />
                <p className="font-['Inter'] text-[11px] text-[#637381]">
                  Agree to the <span className="text-[#0b2d72] ">Terms and Conditions </span>and our <span className="text-[#0b2d72] ">Privacy Policy</span>
                </p>
              </div>

            <button
              disabled={isSubmitting || !isLoaded}
              className="mt-4 h-[48px] w-full rounded-[8px] bg-[#0b2d72] font-medium text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating account...' : 'Register'}
            </button>

              <div className="mt-[14px] flex items-center gap-3">
                <div className="h-px flex-1 bg-[#DFE4EA]" />
                <p className="font-['Inter'] text-[12px] text-[#8899A8]">or</p>
                <div className="h-px flex-1 bg-[#DFE4EA]" />
              </div>

              <button
                type="button"
                onClick={onRegisterWithGoogle}
                disabled={isGoogleSubmitting || isSubmitting}
                className="mt-[14px] flex h-[48px] w-full items-center justify-center gap-3 rounded-[8px] border border-[#DFE4EA] bg-white font-['Inter'] text-[14px] font-medium text-[#1E293B] transition hover:bg-[#F8FAFC] disabled:opacity-50"
              >
                <svg aria-hidden viewBox="0 0 48 48" className="h-5 w-5" role="img">
                  <path
                    fill="#FFC107"
                    d="M43.61 20.08H42V20H24v8h11.3C33.65 32.66 29.23 36 24 36c-6.63 0-12-5.37-12-12s5.37-12 12-12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20c0-1.34-.14-2.65-.39-3.92z"
                  />
                  <path
                    fill="#FF3D00"
                    d="M6.31 14.69l6.57 4.82C14.66 15.11 18.95 12 24 12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 16.32 4 9.66 8.34 6.31 14.69z"
                  />
                  <path
                    fill="#4CAF50"
                    d="M24 44c5.15 0 9.86-1.97 13.41-5.19l-6.19-5.24C29.14 35.09 26.72 36 24 36c-5.21 0-9.62-3.32-11.28-7.95l-6.52 5.02C9.51 39.56 16.18 44 24 44z"
                  />
                  <path
                    fill="#1976D2"
                    d="M43.61 20.08H42V20H24v8h11.3c-.79 2.28-2.25 4.24-4.08 5.57h.01l6.19 5.24C36.98 39.2 44 34 44 24c0-1.34-.14-2.65-.39-3.92z"
                  />
                </svg>
                {isGoogleSubmitting ? 'Redirecting to Google...' : 'Google'}
              </button>

              <p className="mt-[16px] text-center font-['Inter'] text-[12px] text-[#637381]">
                Already have an account?{' '}
                <Link href="/sign-in" className="font-semibold text-[#0b2d72]">
                  Login
                </Link>
              </p>
            </form>
          </>
        ) : (
          <form className="flex flex-col gap-[16px]" onSubmit={onVerifyEmail}>
            <h2 className="text-[24px] font-bold">Verify Email</h2>
            <p className="text-sm text-gray-500">
              A code was sent to your email. Enter it below.
            </p>
            <input
              required
              placeholder="Verification code"
              className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] px-[20px] outline-none focus:border-[#1E293B]"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              disabled={isSubmitting}
              className="h-[48px] w-full rounded-[8px] bg-[#0b2d72] font-medium text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {isSubmitting ? 'Verifying...' : 'Verify and continue'}
            </button>
            {!isLoaded && (
              <p className="text-center text-xs text-gray-500">Loading authentication...</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}