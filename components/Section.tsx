import type { ReactNode } from "react";

export function Section({ id, eyebrow, title, children, className = "" }: { id?: string; eyebrow?: string; title?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`gsap-lift relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28 ${className}`}>
      {(eyebrow || title) && (
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">{eyebrow}</p>}
          {title && <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}
