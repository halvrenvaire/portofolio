import { cn, isPlaceholder } from "@/lib/utils";

/**
 * Renders a content string. Placeholders such as "[Full Name]" get a dashed
 * outline so unfinished content is obvious during review.
 */
export function Content({
  value,
  className,
  as: Tag = "span",
}: {
  value: string;
  className?: string;
  as?: "span" | "p" | "li" | "strong";
}) {
  if (isPlaceholder(value)) {
    return (
      <Tag
        className={cn(
          "rounded-md border border-dashed border-steel-500/50 bg-steel-100/40 px-1.5 [box-decoration-break:clone] text-steel-500",
          className,
        )}
        title="Placeholder — ganti dengan konten terverifikasi di src/data"
      >
        {value}
      </Tag>
    );
  }
  return <Tag className={className}>{value}</Tag>;
}
