'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { useClerk } from '@clerk/nextjs';
import { useSignUp } from '@clerk/nextjs/legacy';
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
  const [error, setError] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const onCreateAccount = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLoaded || !signUp || !setActive) return;

    if (form.password !== form.confirmPassword) {
      setError('Password and confirm password must match.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const result = await signUp.create({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        emailAddress: form.email.trim(),
        password: form.password,
        unsafeMetadata: { middleName: form.middleName.trim() },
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
    if (!verificationCode.trim() || !isLoaded || !signUp || !setActive) return;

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
      setError('Verification is incomplete. Please try again.');
    } catch (err: unknown) {
      setError(extractClerkError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-screen flex-1 flex-col items-center justify-center bg-[#FAFDFF] py-12">
      <div className="w-full max-w-[404px] px-6">
        {!isVerifying ? (
          <>
            <h2 className="mb-[32px] font-['Inter'] text-[24px] font-bold leading-[125%] tracking-[0.2px] text-[#1E293B]">
              Create Account
            </h2>

            <form className="flex flex-col gap-[8px]" onSubmit={onCreateAccount}>
              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  First Name *
                </label>
                <input
                  required
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Last Name *
                </label>
                <input
                  required
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Middle Name
                </label>
                <input
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.middleName}
                  onChange={(e) => setForm({ ...form, middleName: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#1E293B]">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
                  placeholder="Placeholder"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#111928]">
                  Password *
                </label>
                <div className="relative">
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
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
                <p className="font-['Roboto'] text-[12px] tracking-[0.4px] text-[#8899A8]">
                  Minimum of 8 characters, 1 uppercase...
                </p>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label className="font-['Roboto'] text-[14px] font-medium leading-[20px] text-[#111928]">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    required
                    type={showConfirmPassword ? 'text' : 'password'}
                    className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] bg-white px-[20px] font-['Roboto'] text-[14px] outline-none focus:border-[#1E293B] placeholder:text-[#8899A8]"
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
                <p className="font-['Roboto'] text-[12px] text-[#637381]">
                  Agree to the <span className="underline">Terms and Conditions</span>
                </p>
              </div>

              <button
                disabled={isSubmitting}
                className="mt-[24px] h-[48px] w-full rounded-[8px] bg-[#1E293B] font-['Inter'] text-[16px] font-medium text-white transition hover:opacity-90 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating account...' : 'Register'}
              </button>

              <p className="mt-[16px] text-center font-['Roboto'] text-[12px] text-[#637381]">
                Already have an account?{' '}
                <Link href="/sign-in" className="font-semibold text-[#1E293B]">
                  Login
                </Link>
              </p>
            </form>
          </>
        ) : (
          <form className="flex flex-col gap-[16px]" onSubmit={onVerifyEmail}>
            <h2 className="font-['Inter'] text-[24px] font-bold text-[#1E293B]">Verify Email</h2>
            <p className="text-sm text-[#637381]">Enter the code sent to your email to finish account creation.</p>
            <input
              required
              className="h-[45px] w-full rounded-[6px] border border-[#DFE4EA] px-[20px] outline-none"
              placeholder="Verification code"
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              disabled={isSubmitting}
              className="h-[48px] w-full rounded-[8px] bg-[#1E293B] text-white disabled:opacity-50"
            >
              {isSubmitting ? 'Verifying...' : 'Verify and continue'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}