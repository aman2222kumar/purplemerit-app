import type { Metadata } from "next";
import { Sidebar } from "@/components/bookings/sidebar";
import { Dashboard } from "@/components/bookings/dashboard";

export const metadata: Metadata = { title: "Bookings · Creators.app" };

export default function BookingsPage() {
  return (
    <div className="flex min-h-dvh bg-white text-ink">
      <Sidebar />
      <Dashboard />
    </div>
  );
}
