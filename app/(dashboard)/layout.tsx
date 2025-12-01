import React from "react";
import BottomNav from "./components/BottomNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-white font-sans relative pb-20">
      {children}

      <BottomNav />
    </div>
  );
}
