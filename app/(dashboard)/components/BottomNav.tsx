"use client";

import { Home, FileText, Volleyball, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BottomNav = () => {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", icon: Home, href: "/home" },
    { label: "Sessions", icon: Volleyball, href: "/sessions" },
    { label: "Reports", icon: FileText, href: "/reports" },
    { label: "Settings", icon: Settings, href: "/settings" },
  ];

  return (
    <div
      className="
          fixed lg:bottom-3 bottom-0 lg:rounded-b-4xl left-0 right-0 
          bg-[#2E2F33] border-t border-[#3A3A3A]
          py-3 flex justify-around items-center
          max-w-full sm:max-w-full lg:max-w-[400px] mx-auto
          shadow-[0_-2px_10px_rgba(0,0,0,0.4)]
        "
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center relative"
          >
            {/* Active background circle */}
            <div
              className={`
                  p-2 rounded-full transition-all
                  ${isActive ? "bg-[#1A1A1D]" : ""}
                `}
            >
              <Icon
                size={22}
                className={isActive ? "text-white" : "text-gray-400"}
              />
            </div>

            {/* Blue active indicator */}
            {isActive && (
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1"></span>
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default BottomNav;
