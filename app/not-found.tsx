import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-serif text-3xl font-bold text-ink-900">404</h1>
      <p className="mt-2 text-ink-600">That page doesn't exist (yet).</p>
      <Link href="/" className="mt-6 inline-block text-accent-600 hover:underline">
        ← Back home
      </Link>
    </div>
  );
}
