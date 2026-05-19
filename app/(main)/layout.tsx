import { BottomNavigation } from "@/components/layout/BottomNavigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto min-h-screen max-w-lg bg-white pb-[72px]">
      {children}
      <BottomNavigation />
    </div>
  );
}
