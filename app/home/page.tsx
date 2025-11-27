import { HomeIcon, FileText, Users, Settings } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#111111] text-white px-5 py-6 space-y-6 font-sans max-w-sm mx-auto relative">
      {/* <h1 className="text-[22px] font-semibold text-[#9BB5FF] mb-2">Home - Coach</h1> */}
      <div className="flex items-center gap-4 mt-2">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-[#2A2A2A] border border-[#3A3A3A]" />
        <div>
          <p className="text-gray-400 text-xs">Hello,</p>
          <p className="font-semibold text-[15px]">James Owens Jr.</p>
        </div>
        <div className="ml-auto flex gap-3">
          <div className="p-2 rounded-xl bg-[#1B1B1B] border border-[#2A2A2A]"><FileText size={18} className="text-white opacity-80" /></div>
          <div className="p-2 rounded-xl bg-[#1B1B1B] border border-[#2A2A2A]"><Settings size={18} className="text-white opacity-80" /></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-[#282828] shadow-md h-24 flex flex-col justify-center">
          <p className="text-[11px] text-gray-400 leading-none">Self</p>
          <p className="text-[17px] font-semibold leading-tight">Evaluation</p>
        </div>
        <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-[#282828] shadow-md h-24 flex flex-col justify-center">
          <p className="text-[11px] text-gray-400 leading-none">My</p>
          <p className="text-[17px] font-semibold leading-tight">Reports</p>
        </div>
      </div>

      <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-[#282828] text-gray-300 text-sm shadow-md mt-2">Guidance</div>

      <div className="space-y-3 mt-2">
        <div className="flex justify-between items-center">
          <p className="text-[18px] font-semibold">Upcoming Events</p>
          <button className="text-[12px] text-blue-400">View All</button>
        </div>
        <div className="bg-[#1C1C1C] p-4 rounded-2xl border border-[#282828] flex gap-4 items-center shadow-md">
          <div className="bg-white text-black w-16 h-16 rounded-xl flex flex-col items-center justify-center font-semibold shadow-sm">
            <p className="text-[9px] tracking-widest text-[#5A5A5A]">JUNE</p>
            <p className="text-[22px] font-bold">28</p>
          </div>
          <div>
            <p className="text-[10px] px-2 py-1 bg-blue-600 inline-block rounded-md mb-1">Selection Trial</p>
            <p className="font-semibold text-[14px]">U14 Selection Trials</p>
            <p className="text-[10px] text-gray-400">Orchard Academy Ground</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 pb-24 mt-4">
        <div className="flex justify-between items-center">
          <p className="text-[18px] font-semibold">Upcoming Sessions</p>
          <button className="text-[12px] text-blue-400">View All</button>
        </div>
        {[1,2,3].map(i => (
          <div key={i} className="bg-[#1C1C1C] p-4 rounded-2xl border border-[#282828] flex gap-4 items-center shadow-md">
            <div className="bg-white text-black w-16 h-16 rounded-xl flex flex-col items-center justify-center font-semibold shadow-sm">
              <p className="text-[9px] tracking-widest text-[#5A5A5A]">JUNE</p>
              <p className="text-[22px] font-bold">28</p>
            </div>
            <div>
              <p className="text-[11px] text-gray-300 mb-1">4:00PM - 6:00PM</p>
              <p className="font-semibold text-[14px] leading-tight">U14 Tactical Training - Zone Defense</p>
              <p className="text-[10px] text-gray-400">Orchard Academy Ground</p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-[#0E0E0E] border-t border-[#2A2A2A] py-3 flex justify-around max-w-sm mx-auto shadow-[0_-2px_10px_rgba(0,0,0,0.4)]">
        <HomeIcon size={22} className="text-white" />
        <Users size={22} className="text-gray-500" />
        <FileText size={22} className="text-gray-500" />
        <Settings size={22} className="text-gray-500" />
      </div>
    </div>
  );
}
