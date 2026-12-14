import { BottomNav } from "@/components/bottom-nav";

/** Shell for the signed-in tabs: scrolling content with the bottom nav pinned. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="flex flex-1 flex-col">{children}</div>
      <BottomNav />
    </>
  );
}
