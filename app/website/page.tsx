import type { Metadata } from "next";
import { WebsitePreview } from "@/components/website/website-preview";

export const metadata: Metadata = { title: "Your website · Creators.app" };
export default function WebsitePage() {
  return <WebsitePreview />;
}
