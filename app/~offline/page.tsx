export const metadata = { title: "Offline" };

// Served by the service worker when a navigation fails with no network.
export default function Offline() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-6xl">💌</p>
      <h1 className="mt-4 text-2xl font-semibold text-primary">
        You&apos;re offline
      </h1>
      <p className="mt-2 max-w-sm text-secondary">
        Our little page needs a connection to load fresh memories. Reconnect and
        it&apos;ll be right back.
      </p>
    </main>
  );
}
