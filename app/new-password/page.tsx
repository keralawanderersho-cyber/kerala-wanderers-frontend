import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import NewPasswordForm from "./components/NewPasswordForm";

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
        <p className="text-text-secondary text-sm mt-2">
          Enter your new password
        </p>

        {/* Client Component (form) */}
        <NewPasswordForm />
      </div>
    </>
  );
}
