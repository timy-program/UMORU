"use client";

import { useRouter } from "next/navigation";
import {
  User,
  Package,
  Store,
  Video,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/lib/hooks/useAuth";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProfilePage() {
  const { profile, loading, signOut } = useAuth();
  const router = useRouter();

  if (loading) return <LoadingSpinner size="lg" className="min-h-screen" />;

  if (!profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
        <User className="h-16 w-16 text-gray-300" />
        <p className="text-gray-500">Sign in to view your profile</p>
        <Button onClick={() => router.push("/login")}>Sign In</Button>
      </div>
    );
  }

  const menuItems = [
    { href: "/orders", icon: Package, label: "My Orders" },
    ...(profile.role === "vendor"
      ? [{ href: "/vendor/dashboard", icon: Store, label: "Vendor Dashboard" }]
      : []),
    ...(profile.role === "creator"
      ? [
          {
            href: "/creator/dashboard",
            icon: Video,
            label: "Creator Dashboard",
          },
        ]
      : []),
  ];

  return (
    <div>
      <Header title="Profile" showCart={false} />
      <div className="px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt=""
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <User className="h-8 w-8 text-primary-500" />
            )}
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold">
              {profile.full_name || "User"}
            </h2>
            <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-medium capitalize text-primary-600">
              {profile.role}
            </span>
          </div>
        </div>

        {profile.bio && (
          <p className="mt-3 text-sm text-gray-600">{profile.bio}</p>
        )}

        <div className="mt-8 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-xl p-3 transition-colors hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </Link>
          ))}

          <button
            onClick={async () => {
              await signOut();
              router.push("/login");
            }}
            className="flex w-full items-center gap-3 rounded-xl p-3 text-red-500 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
