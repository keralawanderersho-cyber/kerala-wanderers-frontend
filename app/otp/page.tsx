import Link from "next/link";
import OtpInput from "./components/OtpInput";
import BackButton from "@/components/ui/BackButton";

interface OtpPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function OtpPage({ searchParams }: OtpPageProps) {
  const resolvedSearchParams = await searchParams;

  const actionType = resolvedSearchParams?.actionType ?? "";

  const email = resolvedSearchParams?.email ?? "";

  return (
    <>
      <BackButton />

      <div className="flex flex-col p-6 grow">
        <h1 className="text-text-primary text-3xl font-bold mt-8">
          {actionType === "verify"
            ? "Verify Account"
            : actionType === "reset"
            ? "Reset Password"
            : ""}
        </h1>
        <p className="text-text-secondary text-sm mt-2">
          {actionType === "verify" ? (
            <>
              {" "}
              Please verify your account by entering the
              <br />
              OTP sent to you.
            </>
          ) : actionType === "reset" ? (
            "Please share OTP to change your password"
          ) : (
            ""
          )}
        </p>

        {/* Otp Input */}
        <OtpInput email={email as string} />

        <div className="flex flex-col items-center mt-6 text-sm text-text-secondary">
          <p>
            Didn&apos;t receive code?{" "}
            <Link
              href="/resend-otp"
              className="text-brand underline hover:text-brand-hover font-medium"
            >
              Resend OTP
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
