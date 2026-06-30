import { Navbar } from "@/components/Navbar";

export const RoomPageSkeleton = () => {
  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar onSearch={() => {}} />
      <main className="px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto max-w-6xl animate-pulse space-y-4">
          <div className="h-5 w-44 rounded bg-zinc-200" />
          <div className="h-64 rounded-2xl bg-zinc-200 sm:h-80 md:h-[26rem]" />
          <div className="h-8 w-80 rounded bg-zinc-200" />
          <div className="h-32 rounded-2xl bg-zinc-200" />
        </div>
      </main>
    </div>
  );
};
