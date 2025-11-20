import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";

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

      {/* Form Content Container */}
      <div className="relative z-10 flex flex-col h-full lg:bg-transparent">
        <div className="h-[40%] flex items-start pt-8 px-6 relative">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent" />
        </div>

        <div
          className="flex flex-col grow 
                       bg-background rounded-t-3xl p-6
                       lg:rounded-none"
        >
          <form className=" space-y-5">
            {/* Email/Phone Input */}
            <div>
              <label
                htmlFor="email"
                className="text-text-primary text-sm opacity-80"
              >
                Email / Phone
              </label>

              <div className="mt-2">
                <input
                  type="email"
                  id="email"
                  defaultValue="example@gmail.com"
                  className="
        w-full 
       bg-input text-text-primary placeholder-text-muted
        rounded-2xl 
        px-6 py-3
        border-2 border-transparent
        
        focus:outline-none
        focus:ring-2 focus:ring-brand
        
        transition
      "
                  placeholder="Enter your email or phone"
                />
              </div>
            </div>
            {/* Password Input */}
            <div className="mt-5">
              <label
                htmlFor="password"
                className="text-text-primary text-sm opacity-80"
              >
                Password
              </label>

              <div className="relative mt-2">
                <input
                  type="password"
                  id="password"
                  defaultValue="**********"
                  className="
        w-full 
        bg-input text-text-primary placeholder-text-muted
        rounded-2xl 
        px-6 py-3
        pr-14
        border-2 border-transparent
        
        focus:outline-none
        focus:ring-2 focus:ring-brand

        transition
      "
                  placeholder="Enter your password"
                />

                <Eye className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 cursor-pointer" />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full bg-brand hover:bg-brand-hover text-text-primary hover:cursor-pointer py-3 rounded-2xl font-medium flex items-center justify-center gap-2"
            >
              Sign In
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          {/* Links Section */}
          <div className="flex flex-col items-center mt-6 text-sm text-text-secondary">
            <p className="mb-4">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-brand underline hover:text-brand-hover font-medium"
              >
                Sign Up
              </Link>
            </p>

            <Link
              href="/forgot-password"
              className="text-brand underline hover:text-brand-hover text-sm font-medium"
            >
              Forgot Password
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
