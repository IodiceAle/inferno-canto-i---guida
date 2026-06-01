"use client";
import { useEffect } from "react";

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
    <div className="flex h-screen flex-col items-center justify-center bg-[#F5F0E6] text-[#6B1E16]">
      <h2 className="text-2xl font-serif font-bold mb-4">Qualcosa è andato storto!</h2>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-[#6B1E16] text-[#F5F0E6] rounded"
      >
        Riprova
      </button>
    </div>
  );
}
