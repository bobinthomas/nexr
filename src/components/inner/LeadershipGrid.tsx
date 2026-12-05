import type { Leader } from "@/content/pages/about";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";

export default function LeadershipGrid({ leaders }: { leaders: readonly Leader[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {leaders.map((l, i) => (
        <li key={i} className="flex flex-col border border-nexr-hairline p-6">
          <div className="flex aspect-[4/5] items-center justify-center bg-nexr-panel">
            <TextOrPlaceholder value={l.photo} />
          </div>
          <p className="type-h3 mt-6 text-nexr-text">
            <TextOrPlaceholder value={l.name} />
          </p>
          <p className="type-small mt-2 text-nexr-muted">
            <TextOrPlaceholder value={l.role} />
          </p>
          <p className="type-small mt-4 text-nexr-text-2">
            <TextOrPlaceholder value={l.bio} />
          </p>
        </li>
      ))}
    </ul>
  );
}
