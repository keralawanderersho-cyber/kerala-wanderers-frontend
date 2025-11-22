// app/signup/page.tsx
import Image from "next/image";
import SignUpForm from "./components/SignupForm";

interface SignupPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SignUpPage({ searchParams }: SignupPageProps) {
  const resolvedSearchParams = await searchParams;

  const role = resolvedSearchParams?.role ?? "";

  console.log(role);
  return (
    <>
      {/* Background Image */}
      <div className="absolute inset-0 top-0 h-[40vh] lg:h-[40%]">
        <Image
          src="/signin-bg.jpg"
          alt="football goalpost at night"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />
      </div>

      {/* Layout Container */}
      <div className="relative z-10 flex flex-col h-full lg:bg-transparent">
        <div className="h-[40%] flex flex-col justify-end px-6 pb-8 text-center text-text-primary">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <p className="text-text-secondary text-sm mt-1">
            Quickly make your account in 1 minute
          </p>
        </div>

        {/* Client-side Form */}
        <div className="flex flex-col grow bg-background rounded-t-3xl px-6 pb-10 lg:rounded-none">
          <SignUpForm role={role as string} />
        </div>
      </div>
    </>
  );
}
