import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";

export default function SignUpPage() {
  return (
    <>
      {/* Background Image */}
      <div className="absolute inset-0 top-0 h-[40%]">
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

      <div className="relative z-10 flex flex-col h-full bg-background lg:bg-transparent">
        <div className="h-[40%] flex flex-col justify-end px-6 pb-8 text-center text-text-primary">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <p className="text-text-secondary text-sm mt-1">
            Quickly make your account in 1 minute
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col grow bg-background rounded-t-3xl px-6 pb-12 lg:rounded-none">
          <form className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="text-text-primary text-sm opacity-80">
                Email / Phone
              </label>
              <input
                type="email"
                id="email"
                defaultValue="elementary221b@gmail.com"
                className="
                    block w-full mt-2 
                    bg-input text-text-primary placeholder-text-muted
                    rounded-2xl px-5 py-3
                    border-2 border-transparent
                    focus:outline-none focus:ring-2 focus:ring-brand
                    transition
                  "
                placeholder="Enter your email or phone"
              />
            </div>

            {/* Password */}
            <div>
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
                  defaultValue="*************"
                  className="
                      w-full 
                       bg-input text-text-primary placeholder-text-muted
                      rounded-2xl px-5 py-3 pr-14
                      border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-brand
                    "
                  placeholder="Enter your password"
                />
                <Eye className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Confirm Password (with error state) */}
            <div>
              <label
                htmlFor="confirm"
                className="text-text-primary text-sm opacity-80"
              >
                Confirm Password
              </label>
              <div className="relative mt-2">
                <input
                  type="password"
                  id="confirm"
                  defaultValue="elementary221"
                  className="
                      w-full
                       bg-input text-text-primary placeholder-text-muted
                      rounded-2xl px-5 py-3 pr-14
                       border-2 border-transparent
                      focus:outline-none focus:ring-2 focus:ring-brand
                      transition
                    "
                  placeholder="Confirm your password"
                />
                <Eye className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>

              {/* Error Box */}
              {/* <div className="mt-3 bg-red-800/70 border border-red-700 text-red-300 text-sm px-4 py-2 rounded-xl flex items-center gap-2">
                  <span className="text-red-400">⚠️</span>
                  <span>ERROR: Password Don’t Match!</span>
                </div> */}
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="
                  w-full bg-brand hover:bg-brand-hover
                  text-text-primary py-3 rounded-2xl 
                  mt-6 hover:cursor-pointer
                  font-medium flex items-center justify-center gap-2
                  transition
                "
            >
              Sign Up
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          <p className="text-center text-text-secondary text-sm mt-5">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-brand font-medium underline hover:text-brand-hover"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
