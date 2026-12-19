import type { Metadata } from "next";
import { Sidebar } from "@/components/bookings/sidebar";
import { Availability } from "@/components/bookings/availability";

export const metadata: Metadata = { title: "Availability · Creators.app" };

export default function AvailabilityPage() {
  return (
    <div className="flex min-h-dvh bg-white text-ink">
      <Sidebar />
      <Availability />
    </div>
  );
}
