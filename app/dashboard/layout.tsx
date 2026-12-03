import type { Metadata } from "next";
import Sidebar from "../components/sidebar/Sidebar";

export const metadata: Metadata = {
  title: "SentinelPay",
  description: "SentinelPay fraud monitoring dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen gap-1.5 text-black bg-white dark:bg-black/85 dark:text-white">
      <div className="bg-white dark:bg-linear-to-b from-black/90 to-black/90 text-white shadow-xl z-50 overflow-hidden border-r border-white/40 rounded-lg">
        <Sidebar />
      </div>
      <main className="flex-1 min-h-screen overflow-auto">{children}</main>
    </div>
  );
}
