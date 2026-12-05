import type { Text } from "@/content/types";
import TextOrPlaceholder from "@/components/ui/TextOrPlaceholder";

export default function CertificationsList({ items }: { items: readonly Text[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((c, i) => (
        <li key={i} className="type-body border border-nexr-hairline px-4 py-3 text-nexr-text">
          <TextOrPlaceholder value={c} />
        </li>
      ))}
    </ul>
  );
}
