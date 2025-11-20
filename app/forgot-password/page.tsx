import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="pt-8 px-6 flex items-center">
        <Link href="#" className="text-text-primary opacity-80">
          <ArrowLeft className="h-6 w-6" />
        </Link>

        <div className="h-7 w-px bg-text-primary opacity-40 mx-3"></div>
      </div>
      <div className="flex flex-col p-6 grow">
        <h1 className="text-text-primary text-3xl font-bold mt-8">
          Forgot Password?
        </h1>
        <p className="text-text-secondary text-sm mt-2">
          Enter your email/ phone number to reset your
          <br />
          password.
        </p>

        {/* Email / Phone Input Field */}
        <label
          htmlFor="email-phone"
          className="text-text-primary text-sm opacity-80 mt-10"
        >
          Email / Phone
        </label>
        <input
          id="email-phone"
          type="text"
          defaultValue="elementary221b@gmail.com"
          className="w-full h-12 mt-2 px-4  bg-input text-text-primary placeholder-text-muted rounded-xl text-base 
                       focus:outline-none focus:ring-2 focus:ring-brand transition-shadow duration-200 
                       "
          placeholder="Enter email or phone number"
        />

        {/* Send OTP Button */}
        <button
          type="button"
          className="w-full bg-brand hover:bg-brand-hover hover:cursor-pointer
                      text-primary py-3 mt-7 rounded-2xl 
                      font-medium flex items-center justify-center gap-2
                      transition"
        >
          Confirm
          <ArrowRight className="h-5 w-5" />
        </button>

        {/* "Don't have an account?" link */}
        <div className="flex justify-center mt-6 text-sm text-text-secondary">
          <p>
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-brand underline hover:text-brand-hover font-medium"
            >
              Sign Up.
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
