"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const BackButton = ({ heading }: { heading?: string }) => {
  const router = useRouter();

  return (
    <div className="pt-8 px-6 flex items-center">
      <button
        onClick={() => router.back()}
        className="text-text-primary opacity-80 hover:cursor-pointer"
      >
        <ArrowLeft className="h-6 w-6" />
      </button>
      <div className="h-7 w-px bg-text-primary opacity-40 mx-3"></div>
      {heading && <h1>Complete Profile</h1>}
    </div>
  );
};

export default BackButton;
