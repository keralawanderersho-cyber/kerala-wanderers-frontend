"use client";

import { resendOtp } from "@/app/actions/authActions";
import { useState } from "react";
import { toast } from "sonner";

const ResendOtp = ({
  identifier,
  type,
}: {
  identifier: string;
  type: string;
}) => {
  const [loading, setLoading] = useState(false);

  const resendClick = async () => {
    if (!identifier || !type) {
      return;
    }
    setLoading(true);
    try {
      const result = await resendOtp({ identifier, type });

      if (result.success) {
        console.log(result);
        toast.success(result.success);
      } else {
        toast.error(result.message);
      }
    } catch (err: unknown) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col items-center mt-6 text-sm text-text-secondary">
      <p>
        Didn&apos;t receive code?{" "}
        <button
          disabled={loading}
          onClick={() => resendClick()}
          className="text-brand underline hover:text-brand-hover hover:cursor-pointer font-medium"
        >
          Resend OTP
        </button>
      </p>
    </div>
  );
};

export default ResendOtp;
