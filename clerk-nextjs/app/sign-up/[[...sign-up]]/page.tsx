// 'use client'

import LeftSide from "@/app/components/sign-in/LeftSide";
import RightSide from "@/app/components/sign-in/RightSide";

export default function SignUpPage() {
  return (

    <main className="flex min-h-screen w-full flex-col lg:flex-row bg-white">
        <LeftSide />
        <RightSide />
    </main>
  );
}