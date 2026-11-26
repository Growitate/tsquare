import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-24 bg-background">
      <p className="text-xs tracking-luxe uppercase text-muted-foreground font-mono">
        404 &bull; Page Not Found
      </p>
      <h1 className="font-heading font-light text-5xl md:text-7xl mt-4">
        Spatial Void
      </h1>
      <p className="mt-4 text-sm text-foreground/70 max-w-md font-light leading-relaxed">
        The requested architectural page or document does not exist in the studio archives.
      </p>
      <Link
        to="/"
        className="mt-8 px-8 py-3 bg-foreground text-background text-xs tracking-wide-luxe uppercase hover:bg-accent hover:text-foreground transition-colors inline-flex items-center gap-2 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Studio</span>
      </Link>
    </div>
  );
}
