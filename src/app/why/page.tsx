import Link from 'next/link';
import { messaging } from '@/lib/brand';
import { Button } from '@/components/Button';

export const metadata = {
  title: 'Why bokaNu',
  description: messaging.oneLiner,
};

export default function WhyPage() {
  return (
    <article className="mx-auto max-w-2xl">
      <p className="text-sm font-medium uppercase tracking-wide text-pine-700">Positioning</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[var(--color-text)]">Why bokaNu</h1>
      <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-muted)]">{messaging.oneLiner}</p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Category</h2>
        <p className="mt-2 text-[var(--color-text-muted)]">{messaging.category}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">If this didn’t exist</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-text-muted)]">
          {messaging.alternatives.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Who feels it first</h2>
        <p className="mt-2 font-medium text-[var(--color-text)]">{messaging.icp.name}</p>
        <p className="mt-2 text-[var(--color-text-muted)]">
          <span className="font-medium text-[var(--color-text)]">Trigger:</span> {messaging.icp.trigger}
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-[var(--color-text-muted)]">
          {messaging.icp.pains.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">What you get</h2>
        <div className="mt-4 space-y-4">
          {messaging.valueProps.map((vp) => (
            <div
              key={vp.title}
              className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-5 ring-1 ring-[var(--color-border)]"
            >
              <h3 className="font-semibold text-[var(--color-text)]">{vp.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{vp.body}</p>
              <p className="mt-2 text-xs text-pine-700">Proof: {vp.proof}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Objections</h2>
        <dl className="mt-4 space-y-4">
          {messaging.objections.map((o) => (
            <div key={o.q}>
              <dt className="font-medium text-[var(--color-text)]">{o.q}</dt>
              <dd className="mt-1 text-sm text-[var(--color-text-muted)]">{o.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/#assets">
          <Button>{messaging.ctaPrimary}</Button>
        </Link>
        <Link href="/">
          <Button variant="secondary">Back home</Button>
        </Link>
      </div>
    </article>
  );
}
