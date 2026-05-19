"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingBag, User, Video } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { href: "/feed", icon: Home, label: "Home" },
  { href: "/shop", icon: Search, label: "Shop" },
  { href: "/creator/videos", icon: Video, label: "Create" },
  { href: "/cart", icon: ShoppingBag, label: "Cart" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-[72px] max-w-lg items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 transition-colors duration-200",
                isActive ? "text-primary-500" : "text-gray-500"
              )}
            >
              <item.icon
                className={cn("h-6 w-6", isActive && "stroke-[2.5]")}
              />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
