import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ForgotPasswordForm from "./components/ForgotPasswordForm";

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

        {/* Client Component Form */}
        <ForgotPasswordForm />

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
