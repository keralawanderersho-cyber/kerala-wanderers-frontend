import Image from "next/image";
import { ChevronDown } from "lucide-react";
import BackButtonNav from "@/components/ui/BackButtonNav";

export default function UserRequestProfile({id}: {id: string}) {
  return (
    <div className="h-screen bg-background text-white font-sans flex flex-col">

      {/* ---- Header (Fixed) ---- */}
      <div className="sticky top-0 z-50 bg-background">
        <BackButtonNav />
      </div>

      {/* ---- Scrollable Content ---- */}
      <div className="overflow-y-auto h-full pb-10">

        <div className="px-6 mt-6">

          {/* Profile */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full overflow-hidden">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png"
                alt="profile"
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>

            <p className="text-[18px] font-semibold mt-3">John Doe</p>
          </div>

          {/* Info Section */}
          <div className="mt-8 space-y-6">

            {/* Row 1 */}
            <div className="flex justify-between text-[14px]">
              <div>
                <p className="text-text-secondary">Gender</p>
                <p className="mt-1">Male</p>
              </div>
              <div>
                <p className="text-text-secondary">DOB</p>
                <p className="mt-1">02 June 2000</p>
              </div>
            </div>

            {/* Email */}
            <div>
              <p className="text-text-secondary text-[14px]">Email</p>
              <p className="mt-1 text-[14px]">john@gmail.com</p>
            </div>

            {/* Mobile */}
            <div>
              <p className="text-text-secondary text-[14px]">Mobile Number</p>
              <p className="mt-1 text-[14px]">+91 9876543210</p>
            </div>

            {/* Location */}
            <div>
              <p className="text-text-secondary text-[14px]">Location</p>
              <p className="mt-1 text-[14px]">Malappuram, Kerala</p>
            </div>

            {/* Assigned Coach */}
            <div>
              <p className="text-text-secondary text-[14px] mb-2">Assigned Coach</p>
              <button
                className="
                  w-full
                  bg-[#1A1A1D]
                  border border-border
                  px-4 py-3
                  rounded-xl
                  flex items-center justify-between
                  text-[14px]
                "
              >
                <span>Pradeep Kumar</span>
                <ChevronDown className="w-4 h-4 text-text-secondary" />
              </button>
            </div>

            {/* ID Proof */}
            <div>
              <p className="text-text-secondary text-[14px] mb-2">ID Proof</p>
              <div
                className="
                  w-full
                  bg-[#1A1A1D]
                  border border-border
                  px-4 py-3
                  rounded-xl
                  flex items-center justify-between
                  text-[14px]
                "
              >
                <span className="truncate">IMG_4564.jpg</span>
                <button className="text-brand font-medium text-[14px]">
                  View
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ---- Buttons ---- */}

      </div>
    </div>
  );
}



        // <div className="flex items-center gap-4 px-6 mt-10 mb-6">
        //   <button
        //     className="
        //       flex-1 py-3 rounded-xl 
        //       border border-border 
        //       bg-[#1A1A1D]
        //       text-[15px] font-semibold
        //       text-white
        //       active:scale-[0.97] transition
        //     "
        //   >
        //     Reject
        //   </button>

        //   <button
        //     className="
        //       flex-1 py-3 rounded-xl 
        //       bg-brand text-white
        //       text-[15px] font-semibold
        //       active:scale-[0.97] transition
        //     "
        //   >
        //     Approve
        //   </button>
        // </div>
