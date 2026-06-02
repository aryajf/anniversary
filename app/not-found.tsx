import Link from "next/link";

export const metadata = { title: "Lost — Anniversary" };

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-6 text-center">
      <div className="aurora absolute inset-0" aria-hidden />
      <p className="relative z-10 font-serif text-[clamp(4.5rem,22vw,12rem)] font-semibold leading-none text-primary">
        404
      </p>
      <h1 className="relative z-10 mt-2 font-serif text-2xl text-primary sm:text-3xl">
        This page wandered off
      </h1>
      <p className="relative z-10 mt-3 max-w-sm text-secondary">
        Even the best love stories take a wrong turn now and then. Let&apos;s find
        our way back.
      </p>
      <Link
        href="/"
        className="relative z-10 mt-8 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105"
      >
        Back to us
      </Link>
    </main>
  );
}
