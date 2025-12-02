"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import {
  ArrowLeft,
  MoreVertical,
  MapPin,
  CalendarDays,
  Clock,
  ChevronRight,
} from "lucide-react";

export default function SessionDetails() {
  return (
    <div className="min-h-screen bg-background text-primary pb-10">

      {/* Header */}
      <BackButtonNav />

      <div className="px-5 pt-5">

      {/* Location */}
      <div className="flex items-center gap-2 text-brand text-sm">
        <MapPin size={16} />
        <span className="text-primary">Greenfield Academy Ground</span>
      </div>

      {/* Title */}
      <h1 className="text-xl font-semibold mt-3 leading-snug">
        U14 Tactical Training – Zone Defense
      </h1>

      {/* Coach */}
      <p className="mt-2 text-text-secondary text-sm">
        Coach: <span className="text-primary">Marvin</span>
      </p>

      {/* Date, Time, Duration box */}
      <div className="bg-surface border border-border rounded-xl p-4 mt-5">
        <div className="flex items-center gap-4">

          {/* Date */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-primary">
              <CalendarDays size={18} />
              <span className="text-sm">20 June 2025</span>
            </div>
            <span className="text-text-secondary text-xs mt-1">Saturday</span>
          </div>

          {/* Divider */}
          <div className="h-10 w-px bg-border"></div>

          {/* Time */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-primary">
              <Clock size={18} />
              <span className="text-sm">3:00 AM – 4:00 AM</span>
            </div>
            <span className="text-text-secondary text-xs mt-1">1 hr</span>
          </div>
        </div>
      </div>

      {/* Players Card */}
      <button className="bg-surface border border-border rounded-xl p-4 mt-4 w-full flex items-center justify-between">
        <div>
          <p className="text-primary font-medium">Players</p>
          <p className="text-text-secondary text-sm">23 Players Assigned</p>
        </div>
        <ChevronRight size={20} className="text-text-secondary" />
      </button>
      </div>
    </div>
  );
}
