"use client";

import { useEffect } from "react";

/**
 * Écran d'erreur du segment racine : affiche un message générique (jamais le détail
 * technique) et permet de relancer le rendu via `retry()`.
 */
export default function RootError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Une erreur est survenue</h1>
      <p className="max-w-md text-muted">
        La page n&apos;a pas pu s&apos;afficher. Réessayez dans un instant.
      </p>
      <button type="button" onClick={() => retry()} className="action-link">
        Réessayer
      </button>
    </main>
  );
}
