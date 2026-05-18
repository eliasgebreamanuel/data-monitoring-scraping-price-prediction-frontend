import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import LeftSide from "@/app/components/sign-in/LeftSide";
import LoginForm from "@/app/components/sign-in/LoginForm";

export default async function SignInPage() {
  const { userId } = await auth();
  if (userId) redirect('/');

  return (
    <main className="flex min-h-screen w-full flex-col lg:flex-row bg-white">
      <LeftSide />
      <LoginForm />
    </main>
  );
}