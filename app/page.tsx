import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/football-bg.jpg"
          alt="football background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col justify-end h-full px-6 pb-8 text-center text-text-primary">
        <h1 className="text-3xl font-bold leading-tight">
          Welcome To
          <br />
          Kerala Wanderers
        </h1>

        <p className="mt-2 text-text-primary opacity-90">Football Academy</p>

        <Link
          href="/onboarding"
          className="mt-6 w-full bg-brand hover:bg-blue-700 text-text-primary py-4 rounded-2xl font-medium flex items-center justify-center gap-2"
        >
          Get Started
          <ArrowRight className="w-5 h-5" />
        </Link>

        <div className="mt-8 text-sm text-text-secondary">
          Already have account?{" "}
          <Link href="/signin" className="underline text-brand hover:text-brand-hover">
            Sign In
          </Link>
        </div>
      </div>
    </>
  );
}
