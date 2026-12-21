import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';

export function NotFoundPage() {
  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-electric">404 · Route Not Found</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
          Signal Lost in Latent Space
        </h1>
        <p className="mt-4 text-sm text-muted-ink">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-white hover:bg-electric-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
      </div>
    </PageTransition>
  );
}
