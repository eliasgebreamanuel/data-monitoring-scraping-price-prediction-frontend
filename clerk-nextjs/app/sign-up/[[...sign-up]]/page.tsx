import LeftSide from "@/app/components/sign-in/LeftSide";
import RightSide from "@/app/components/sign-in/RightSide";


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