// app/signin/page.tsx
import Image from "next/image";
import SignInForm from "./components/SignInForm"; // client component

export default function SignInPage() {
  return (
    <>
      {/* Background Image Container */}
      <div className="absolute inset-0 top-0 h-[40%]">
        <Image
          src="/signin-bg.jpg"
          alt="football goalpost at night"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Layout Container */}
      <div className="relative z-10 flex flex-col h-full lg:bg-transparent">
        <div className="h-[40%] flex items-start pt-8 px-6 relative">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />
        </div>

        {/* Client-side Form */}
        <div className="flex flex-col grow bg-background rounded-t-3xl p-6 lg:rounded-none">
          <SignInForm />
        </div>
      </div>
    </>
  );
}
