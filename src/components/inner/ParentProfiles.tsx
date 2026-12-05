import { PARENTS, type Parent } from "@/content/site";
import { isPlaceholder } from "@/content/types";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";
import CornerTicks from "@/components/visuals/CornerTicks";

/** One component for both parents, so neither is ever styled differently. */
function ParentCard({ parent }: { parent: Parent }) {
  return (
    <li data-parent={parent.name} className="relative flex flex-col gap-6 bg-nexr-panel p-6 lg:p-10">
      <CornerTicks />
      <div className="flex h-16 items-center">
        <TextOrPlaceholder value={parent.logo} />
      </div>
      <h3 className="type-h3 text-nexr-text">{parent.name}</h3>
      <p className="type-body text-nexr-text-2">
        <TextOrPlaceholder value={parent.description} />
      </p>
      <p className="type-small mt-auto">
        {isPlaceholder(parent.href) ? (
          <TextOrPlaceholder value={parent.href} />
        ) : (
          <a href={parent.href} rel="noopener" className="border-b border-nexr-hairline pb-0.5 text-nexr-text hover:border-nexr-accent-bright">
            Visit {parent.name}
          </a>
        )}
      </p>
    </li>
  );
}

export default function ParentProfiles() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {PARENTS.map((p) => (
        <ParentCard key={p.name} parent={p} />
      ))}
    </ul>
  );
}
