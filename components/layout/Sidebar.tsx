"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Video,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface SidebarProps {
  type: "vendor" | "creator";
}

const vendorLinks = [
  { href: "/vendor/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/vendor/products", icon: Package, label: "Products" },
  { href: "/vendor/orders", icon: ShoppingCart, label: "Orders" },
];

const creatorLinks = [
  { href: "/creator/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/creator/videos", icon: Video, label: "Videos" },
  { href: "/creator/earnings", icon: DollarSign, label: "Earnings" },
];

export function Sidebar({ type }: SidebarProps) {
  const pathname = usePathname();
  const links = type === "vendor" ? vendorLinks : creatorLinks;

  return (
    <aside className="hidden w-64 border-r border-gray-100 bg-white p-4 lg:block">
      <nav className="space-y-1">
        {links.map((link) => {
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary-50 text-primary-600"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
