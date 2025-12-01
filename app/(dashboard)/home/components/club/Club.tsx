import { ArrowRight, ChevronRight, FileText, Settings } from "lucide-react";
import Link from "next/link";


const Club = () => {
  return (
    <div className="
      min-h-screen bg-background text-white px-5 py-6 space-y-6 font-sans
      max-w-full sm:max-w-full lg:max-w-sm mx-auto relative
    ">
      
      <div className="flex items-center gap-4 mt-2">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-surface border border-border" />
        <div>
          <p className="text-text-secondary text-xs">Hello,</p>
          <p className="font-semibold text-[15px]">James Owens Jr.</p>
        </div>
        <div className="ml-auto flex gap-3">
          <div className="p-2 rounded-xl bg-surface border border-border">
            <FileText size={18} className="text-white opacity-80" />
          </div>
          <div className="p-2 rounded-xl bg-surface border border-border">
            <Settings size={18} className="text-white opacity-80" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-surface p-4 rounded-2xl border border-border shadow-md h-24 flex flex-col justify-center">
          <p className="text-[11px] text-text-secondary leading-none">Self</p>
          <p className="text-[17px] font-semibold leading-tight">Evaluation</p>
        </div>
        <div className="bg-surface p-4 rounded-2xl border border-border shadow-md h-24 flex flex-col justify-center">
          <p className="text-[11px] text-text-secondary leading-none">My</p>
          <p className="text-[17px] font-semibold leading-tight">Reports</p>
        </div>
      </div>

       <Link href={"/home/requests"} className="
      bg-surface 
      border border-border 
      rounded-2xl 
      p-4
      flex items-center justify-between
      w-full
      shadow-sm
    ">
      {/* Texts */}
      <div>
        <h3 className="text-white text-[16px] font-semibold">
          Requests
        </h3>
        <p className="text-text-secondary text-[13px] mt-1">
          Handle Requests
        </p>
      </div>

      {/* Arrow Button */}
      <div
        className="
          w-10 h-10
          rounded-full
          border border-border
          flex items-center justify-center
          active:scale-95 transition
        "
      >
        <ArrowRight className="w-4 h-4 text-white" />
      </div>
    </Link>


      <div className="space-y-3 mt-6">
        <div className="flex justify-between items-center">
          <p className="text-[15px] font-semibold">Upcoming Events</p>
          <button className="text-[12px] text-brand">View All</button>
        </div>

        <div className="bg-surface p-4 rounded-2xl border border-border flex gap-4 items-center shadow-md">
          <div className="bg-white text-black w-16 h-16 rounded-xl flex flex-col items-center justify-center font-semibold shadow-sm">
            <p className="text-[9px] tracking-widest text-text-muted">JUNE</p>
            <p className="text-[22px] font-bold">28</p>
          </div>
          <div>
            <p className="text-[10px] px-2 py-1 bg-brand inline-block rounded-md mb-1 text-white">Selection Trial</p>
            <p className="font-semibold text-[14px]">U14 Selection Trials</p>
            <p className="text-[10px] text-text-secondary">Orchard Academy Ground</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-24 mt-4">
        <div className="flex justify-between items-center">
          <p className="text-[15px] font-semibold">Upcoming Sessions</p>
          <button className="text-[12px] text-brand">View All</button>
        </div>

        {[1,2,3].map(i => (
          <div key={i} className="bg-surface p-4 rounded-2xl border border-border flex gap-4 items-center shadow-md">
            <div className="bg-white text-black w-16 h-16 rounded-xl flex flex-col items-center justify-center font-semibold shadow-sm">
              <p className="text-[9px] tracking-widest text-text-muted">JUNE</p>
              <p className="text-[22px] font-bold">28</p>
            </div>
            <div>
              <p className="text-[11px] text-text-secondary mb-1">4:00PM - 6:00PM</p>
              <p className="font-semibold text-[14px] leading-tight">U14 Tactical Training - Zone Defense</p>
              <p className="text-[10px] text-text-muted">Orchard Academy Ground</p>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="
        fixed bottom-0 left-0 right-0 bg-surface border-t border-border py-3 flex justify-around 
        lg:max-w-sm mx-auto shadow-[0_-2px_10px_rgba(0,0,0,0.4)]
      ">
        <HomeIcon size={22} className="text-white" />
        <Users size={22} className="text-gray-500" />
        <FileText size={22} className="text-gray-500" />
        <Settings size={22} className="text-gray-500" />
      </div> */}
    </div>
  );
};

export default Club;
