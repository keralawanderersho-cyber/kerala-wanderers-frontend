import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function SelectRolePage() {
  const roles = [
    {
      icon: "/role-icon/coach.svg",
      bgColor: "#FFEEC6",
      value: "coach",
      title: "Coach",
      description: "Manage Your Team with Ease",
    },
    {
      icon: "/role-icon/player.svg",
      bgColor: "#F2E5FF",
      value: "player",
      title: "Player",
      description: "Self- Evaluation Hub",
    },
    {
      icon: "/role-icon/squirt.svg",
      bgColor: "#E6F3D8",
      value: "squirt-soccer",
      title: "Squirt Soccer",
      description: "Fun self-check for ages 3-5!",
    },
    {
      icon: "/role-icon/club.svg",
      bgColor: "#FFEEC6",
      value: "club",
      title: "Club/Academy",
      description: "Quick and easy management",
    },
    {
      icon: "/role-icon/talent-search.svg",
      bgColor: "#F2E5FF",
      value: "talent-search",
      title: "Talent Search",
      description: "Scout rising stars with ease!",
    },
  ];

  return (
    <>
      <div className="pt-8 px-6 flex items-center">
        <Link href="#" className="text-text-primary opacity-80">
          <ArrowLeft className="h-6 w-6" />
        </Link>

        <div className="h-7 w-px bg-text-primary opacity-40 mx-3"></div>
      </div>

      <div className="flex flex-col px-6 grow overflow-y-auto">
        {" "}
        <h1 className="text-text-primary text-3xl font-bold mt-10">
          Select Role
        </h1>
        <p className="text-text-secondary text-sm mt-2">
          Please Select your role
        </p>
        <div className="mt-8 space-y-4">
          {" "}
          {roles.map((role, index) => (
            <Link
              key={index}
              href={`/signup?role=${encodeURIComponent(
                role.value
              )}`}
              className="block"
            >
              <div
                className="w-full flex items-center hover:cursor-pointer p-4 bg-[#39434F99] rounded-xl 
               transition hover:bg-gray-700 border border-[#606873]"
              >
                <div
                  className="shrink-0 w-12 h-12 rounded-lg flex items-center justify-center mr-4"
                  style={{ backgroundColor: role.bgColor }}
                >
                  <Image
                    src={role.icon}
                    alt={role.title}
                    width={28}
                    height={28}
                    className="h-6 w-6"
                  />
                </div>

                <div className="text-left">
                  <h2 className="text-text-primary text-lg font-semibold">
                    {role.title}
                  </h2>
                  <p className="text-text-secondary text-sm">
                    {role.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
