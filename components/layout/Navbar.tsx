import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold">
          Kalyan.dev
        </Link>

        <a
          href="#contact"
          className="rounded-lg bg-black px-5 py-2 text-white hover:bg-neutral-800"
        >
          Book Free Call
        </a>
      </div>
    </header>
  );
}
