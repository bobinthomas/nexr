import { HOME } from "@/content/home";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Eyebrow from "@/components/ui/Eyebrow";

export default function AtAGlanceSection({ id = "at-a-glance" }: { id?: string }) {
  const s = HOME.atAGlance;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative border-t border-nexr-hairline bg-nexr-panel py-20 lg:py-28">
      <div className="mx-auto max-w-page px-inset">
        <h2 id={`${id}-title`}>
          <Eyebrow number={s.number}>{s.title}</Eyebrow>
        </h2>
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden bg-nexr-hairline lg:grid-cols-4">
          {s.figures.map((f) => (
            <div key={f.label} className="flex flex-col bg-nexr-panel p-5 sm:p-6 lg:p-8">
              <dd className="type-figure order-1 text-nexr-accent-bright">
                <AnimatedCounter target={f.value} suffix={"suffix" in f ? f.suffix : ""} />
              </dd>
              <dt className="type-small order-2 mt-6 font-medium uppercase !tracking-[0.06em] text-nexr-text">{f.label}</dt>
              <dd className="type-small order-3 mt-2 text-nexr-text-2">{f.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
