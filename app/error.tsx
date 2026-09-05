'use client'

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Error
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Terjadi kesalahan
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Permintaan gagal diproses. Anda dapat mencoba lagi, atau kembali ke
          Home / Explore untuk melanjutkan penjelajahan.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            className="bg-stone-950 text-stone-50 hover:bg-stone-800"
            onClick={reset}
          >
            Coba lagi
          </Button>
          <Button asChild variant="outline">
            <Link href="/explore">Ke Explore</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Kembali ke Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
