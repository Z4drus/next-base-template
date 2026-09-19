import Link from "next/link";

/** Page 404 : affichée pour toute route inconnue ou tout appel à `notFound()`. */
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">404</h1>
      <p className="text-muted">Cette page n&apos;existe pas.</p>
      <Link href="/" className="action-link">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
