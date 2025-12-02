"use client";

import BackButtonNav from "@/components/ui/BackButtonNav";
import { CalendarDays, ChevronDown, ArrowLeft } from "lucide-react";


export default function CreateSession() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <div className="min-h-screen bg-background text-primary relative max-w-md mx-auto">

      {/* Header */}
      <BackButtonNav />

      {/* Scrollable Content */}
      <div className="px-5 overflow-y-auto max-h-[calc(100vh-100px)] pb-6">
        {/* Title */}
        <h1 className="text-xl font-semibold text-text-primary mb-4 mt-2">Create Session</h1>

        <div className="space-y-5">

          {/* Session Title */}
          <FormField label="Session Title">
            <input
              type="text"
              placeholder="Enter session title"
              className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
          </FormField>

          {/* Location */}
          <FormField label="Location/ Facility">
            <div className="w-full bg-input text-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition flex items-center justify-between cursor-pointer">
              <span>Select facility</span>
              <ChevronDown className="w-4 h-4 text-text-secondary" />
            </div>
          </FormField>

          {/* Date */}
          <FormField label="Date">
            <div className="w-full bg-input rounded-2xl px-6 py-3 border-2 border-transparent focus-within:outline-none focus-within:ring-2 focus-within:ring-brand transition flex items-center justify-between gap-3">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="bg-transparent outline-none w-full text-text-primary placeholder-text-muted"
              />
              <CalendarDays className="w-5 h-5 text-text-secondary flex-shrink-0" />
            </div>
          </FormField>

          {/* Start & End Time */}
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Start Time">
              <input
                type="text"
                placeholder="0:00 AM"
                className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
              />
            </FormField>

            <FormField label="End Time">
              <input
                type="text"
                placeholder="0:00 AM"
                className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
              />
            </FormField>
          </div>

          {/* Age Group */}
          <FormField label="Age Group/ Team">
            <input
              type="text"
              placeholder="Enter an age group/team"
              className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
          </FormField>

          {/* Coach */}
          <FormField label="Coach">
            <div className="w-full bg-input text-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition flex items-center justify-between cursor-pointer">
              <span>Select Coach</span>
              <ChevronDown className="w-4 h-4 text-text-secondary" />
            </div>
          </FormField>

          {/* Number of Players */}
          <FormField label="Number of Players">
            <input
              type="text"
              placeholder="Enter number of players"
              className="w-full bg-input text-text-primary placeholder-text-muted rounded-2xl px-6 py-3 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-brand transition"
            />
          </FormField>

          {/* Attachments */}
          <button
            type="button"
            className="text-brand text-sm font-medium underline hover:text-brand-hover transition"
          >
            + Attachments
          </button>

          {/* Submit */}
          <button 
            onClick={handleSubmit}
            className="w-full bg-brand hover:bg-brand-hover text-white rounded-2xl py-3 font-medium text-base transition mt-6"
          >
            Save & Submit
          </button>
        </div>
      </div>
    </div>
  );
}

/* --- Reusable field wrapper --- */

function FormField({ label, children }: { label: string; children: any }) {
  return (
    <div className="space-y-2">
      <label className="text-text-primary text-sm opacity-80">{label}</label>
      {children}
    </div>
  );
}