import type { Metadata } from "next";
import { mockRestaurant } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: mockRestaurant.name,
  description: `Browse the menu at ${mockRestaurant.name}. Order directly from your table.`,
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
