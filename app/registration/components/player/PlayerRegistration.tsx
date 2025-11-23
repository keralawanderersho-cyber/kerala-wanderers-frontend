import BackButton from "@/components/ui/BackButton";
import { ChevronDown, Calendar } from "lucide-react";

export default function PlayerRegistration() {
  return (
    <>
      <div>
        <BackButton heading="Complete Profile"/>

        <div className="flex ">
          <div className="w-full h-0.5 bg-linear-to-l  from-[#726C6C] to-transparent mt-5" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent mt-5" />
        </div>
      </div>

      {/* Scrollable container */}
      <div className="flex flex-col p-6 pb-20 grow overflow-y-auto max-h-screen">


        {/* ---- FORM ---- */}
        <form className="flex flex-col space-y-5 pb-10">
          {/* Player Name */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">Player Name</label>
            <input
              type="text"
              placeholder="Enter player full Name"
              className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border focus:outline-none"
            />
          </div>

          {/* Gender */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">Gender</label>
            <div className="relative">
              <select className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border appearance-none focus:outline-none">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
            </div>
          </div>

          {/* Date of Birth */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">Date of Birth</label>
            <div className="relative">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border focus:outline-none"
              />
              <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
            </div>
          </div>

          {/* Age Group */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">
              Age Group <span className="text-text-secondary">(Automatic)</span>
            </label>
            <input
              type="text"
              disabled
              placeholder="Age Group"
              className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border opacity-70"
            />
          </div>

          {/* Email ID */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">Email ID</label>
            <input
              type="email"
              placeholder="Enter Manager Name"
              className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border focus:outline-none"
            />
          </div>

          {/* Phone Number */}
          <div className="flex flex-col space-y-2">
            <label className="text-text-primary text-sm">Phone Number</label>
            <input
              type="text"
              placeholder="+91 7559061233"
              className="w-full rounded-xl bg-surface p-4 text-sm text-text-primary border border-border focus:outline-none"
            />
          </div>

          {/* Register Button */}
          <button className="w-full bg-brand text-white py-4 rounded-xl text-center text-base font-semibold mt-4 hover:bg-brand-hover">
            Register
          </button>
        </form>
      </div>
    </>
  );
}
