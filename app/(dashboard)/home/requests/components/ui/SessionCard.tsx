import { MapPin, Users } from 'lucide-react'
import React from 'react'

const SessionCard = () => {
  return (
    <div className="bg-surface rounded-2xl border border-border p-4 shadow-md">

      {/* Tag */}
      <div className="inline-block px-3 py-1 bg-[#1A1A1D] border border-border text-[11px] text-text-secondary rounded-lg">
        Selection Trial
      </div>

      {/* Time */}
      <p className="mt-3 text-text-secondary text-[13px]">
        14 June 2025, 03:00 PM - 04:00 PM
      </p>

      {/* Title */}
      <h2 className="mt-2 text-[16px] font-semibold">U14 Selection Trials</h2>

      {/* Location + Users */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center text-text-secondary text-[13px] gap-1">
          <MapPin className="w-4 h-4" />
          Greenfield Academy Ground
        </div>

        <div className="flex items-center gap-1 text-text-secondary text-[13px]">
          <Users className="w-4 h-4" />
          24
        </div>
      </div>

      {/* Button */}
      <button
        className={`
          mt-4 w-full py-2 rounded-xl text-[14px] font-semibold border border-border
          ${true ? "bg-brand text-white" : "bg-[#1A1A1D] text-brand"}
        `}
      >
        {status}
      </button>
    </div>
  )
}

export default SessionCard
