"use client";

import {
  Activity,
  Bell,
  ChevronsLeft,
  ChevronsRight,
  CreditCard,
  FileChartColumnIncreasing,
  FileCheck,
  LayoutGrid,
  LogOut,
  Menu,
  Settings,
  ShieldExclamationPoint,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
// import { signOut } from "next-auth/react";

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

// Shown on both desktop sidebar and mobile drawer
const navItems: NavItem[] = [
  { name: "Overview", href: "/dashboard", icon: LayoutGrid },
  { name: "Transactions", href: "/dashboard/transactions", icon: CreditCard },
  {
    name: "Fraud Alerts",
    href: "/dashboard/fraud",
    icon: ShieldExclamationPoint,
  },
  { name: "Risk Analysis", href: "/dashboard/risk", icon: Activity },
  {
    name: "Investigations",
    href: "/dashboard/investigations",
    icon: FileCheck,
  },
  { name: "Customers", href: "/dashboard/customers", icon: Users },
  {
    name: "Reports",
    href: "/dashboard/reports",
    icon: FileChartColumnIncreasing,
  },
];

// Only shown inside the mobile hamburger drawer, hidden on md+ desktop sidebar
const mobileOnlyItems: NavItem[] = [
  { name: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const renderLink = (item: NavItem) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setIsOpen(false)}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[0.92rem] transition-all duration-200 ${
          isActive
            ? "bg-black/70 text-white/90 dark:bg-white/85 dark:text-blue-950 font-semibold shadow-md"
            : "hover:bg-black/10 dark:hover:bg-white/10 text-black dark:text-white hover:border hover:border-black/10"
        } ${isCollapsed ? "justify-center px-1" : ""}`}
        title={isCollapsed ? item.name : ""}
      >
        <Icon size={20} />
        {!isCollapsed && <>{item.name}</>}
      </Link>
    );
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-60 p-2 rounded-xl bg-blue-600 dark:bg-blue-900 text-white shadow-lg"
      >
        <span className="relative w-5.5 h-5.5 block">
          <Menu
            size={22}
            className={`absolute inset-0 transition-all duration-200 ${
              isOpen
                ? "opacity-0 rotate-90 scale-50"
                : "opacity-100 rotate-0 scale-100"
            }`}
          />
          <X
            size={22}
            className={`absolute inset-0 transition-all duration-200 ${
              isOpen
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 -rotate-90 scale-50"
            }`}
          />
        </span>
      </button>

      <div
        onClick={() => setIsOpen(false)}
        className={`lg:hidden fixed inset-0 bg-blue-600 dark:bg-blue-950 z-40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        className={`h-full ${isCollapsed ? "w-20 px-2" : "w-60 px-5"} py-4 flex flex-col
          fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0 lg:z-auto`}
      >
        <div className="flex items-center gap-2 mb-9 pt-4">
          <div
            className={`flex items-center gap-3 ${isCollapsed ? "justify-center w-full" : ""}`}
          >
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-lg shrink-0">
              <Image
                src="/logo.jpg"
                alt="SentinelPay Logo"
                width={30}
                height={30}
              />
            </div>
            {!isCollapsed && (
              <div>
                <h1
                  className="text-[1.16rem] font-bold tracking-tight text-black dark:text-white"
                  style={{ fontFamily: "var(--font-dancing)" }}
                >
                  SentinelPay
                </h1>
                <p className="text-blue-600 dark:text-blue-200 text-[0.55rem] -mt-1">
                  TRANSACTION INTELLIGENCE
                </p>
              </div>
            )}
          </div>
        </div>

        <nav className="space-y-1.5 mb-5 pb-16 rounded-sm border-b border-black/85 dark:border-white/90 flex-1">
          {navItems.map(renderLink)}

          <div className="lg:hidden space-y-2">
            {mobileOnlyItems.map(renderLink)}
          </div>
        </nav>

        <div>
            <button
              // onClick={() => signOut({ callbackUrl: "/login" })}
              className={`w-full flex items-center gap-3 px-5 py-2 rounded-2xl text-[0.94rem] text-red-600 hover:bg-black/10 hover:text-red-400 dark:hover:bg-white/10 transition-all duration-200 ${
                isCollapsed ? "justify-center px-2" : ""
              }`}
              title={isCollapsed ? "Logout" : ""}
            >
              <LogOut size={20} />
              {!isCollapsed && <span>Logout</span>}
            </button>
        </div>
        <div >
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex justify-center w-full p-2 dark:hover:bg-white/10 rounded-xl transition-colors text-black/90 hover:bg-black/10 dark:text-white/70 dark:hover:text-white"
            >
              {isCollapsed ? (
                <ChevronsRight size={20} />
              ) : (
                <ChevronsLeft size={20} />
              )}
            </button>
          </div>
      </div>
    </>
  );
}
