import Link from "next/link";
import { ArrowLeft, ArrowRight, EyeIcon } from "lucide-react";

export default function NewPasswordPage() {
  return (
    <>
      <div className="pt-8 px-6 flex items-center">
        <Link href="#" className="text-text-primary opacity-80">
          <ArrowLeft className="h-6 w-6" />
        </Link>

        <div className="h-7 w-px bg-text-primary opacity-40 mx-3"></div>
      </div>

      <div className="flex flex-col p-6 grow">
        <h1 className="text-text-primary text-3xl font-bold mt-8">New Password</h1>
        <p className="text-text-secondary text-sm mt-2">Enter your new password</p>

        {/* Password Input Field */}
        <div className="mt-5">
          <label htmlFor="password" className="text-text-primary opacity-80 text-sm font-medium">
            Password
          </label>
          <div className="relative mt-2">
            <input
              id="password"
              type="password"
              defaultValue="***********"
              className="w-full h-12 px-4 pr-12 bg-input text-text-primary placeholder-text-muted rounded-xl text-base 
                           focus:outline-none focus:ring-2 focus:ring-brand border-2 border-transparent 
                           transition-all duration-200"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition"
              aria-label="Toggle password visibility"
            >
              <EyeIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Confirm Password Input Field */}
        <div className="mt-5">
          <label
            htmlFor="confirm-password"
            className="text-text-primary opacity-80 text-sm font-medium"
          >
            Confirm Password
          </label>
          <div className="relative mt-2">
            <input
              id="confirm-password"
              type="password"
              defaultValue="***********"
              className="w-full h-12 px-4 pr-12 bg-input text-text-primary placeholder-text-muted rounded-xl text-base 
                           focus:outline-none focus:ring-2 focus:ring-brand border-2 border-transparent 
                           transition-all duration-200"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-white transition"
              aria-label="Toggle confirm password visibility"
            >
              <EyeIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <button
          type="submit"
          // onClick={handleSubmit}
          className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
                      text-text-primary py-3 mt-8 rounded-2xl 
                      font-medium flex items-center justify-center gap-2
                      transition"
        >
          Confirm
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </>
  );
}
