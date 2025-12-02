"use client";

import { CalendarDays, Plus } from "lucide-react";

export default function Sessions() {
  return (
    <div className="min-h-screen bg-background text-primary pb-24">

      {/* Top Section */}
      <div className="px-5 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/avatar.png"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-text-secondary text-sm">Saturday,</p>
            <p className="text-primary font-semibold text-base">
              28 June 2025
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <CalendarDays className="text-text-secondary w-6 h-6" />
          <div className="w-6 h-6 rounded-md bg-input flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-text-secondary" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 px-5 mt-6">
        <button className="px-5 py-2 rounded-full bg-brand text-white font-medium">
          All
        </button>
        <button className="px-5 py-2 rounded-full bg-surface text-text-secondary">
          Events
        </button>
        <button className="px-5 py-2 rounded-full bg-surface text-text-secondary">
          Sessions
        </button>
      </div>

      {/* Section Title */}
      <p className="px-5 mt-5 text-text-secondary text-sm">All</p>

      {/* Card List */}
      <div className="space-y-4 px-5 mt-4 overflow-y-auto max-h-[calc(100vh-280px)] pb-4">

        {/* Card Component */}
        <SessionCard
          status="Upcoming"
          statusColor="bg-brand"
          date="14 June 2025, 03:00 PM - 04:00 PM"
          title="U14 Tactical Training – Zone Defense"
          location="Greenfield Academy Ground"
        />

        <SessionCard
          status="Selection Trial"
          statusColor="bg-brand"
          date="14 June 2025, 03:00 PM - 04:00 PM"
          title="U14 Selection Trials"
          location="Greenfield Academy Ground"
        />

        <SessionCard
          status="Ongoing"
          statusColor="bg-success"
          date="14 June 2025, 03:00 PM - 04:00 PM"
          title="U14 Tactical Training – Zone Defense"
          location="Greenfield Academy Ground"
        />
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 lg:right-150 bg-brand hover:bg-brand-hover text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg">
        <Plus size={30} />
      </button>


    </div>
  );
}

/* ─── Components ─────────────────────────────────────────────── */

function SessionCard({ status, statusColor, date, title, location }: any) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      {/* Status */}
      <div className="flex items-center gap-2 mb-2">
        <span className={`px-2 py-0.5 text-xs rounded-md ${statusColor}`}>
          {status}
        </span>
      </div>

      {/* Date */}
      <p className="text-text-secondary text-sm">{date}</p>

      {/* Title */}
      <p className="text-primary font-semibold text-base mt-1">{title}</p>

      {/* Location */}
      <p className="text-text-secondary text-sm mt-2">{location}</p>
    </div>
  );
}

