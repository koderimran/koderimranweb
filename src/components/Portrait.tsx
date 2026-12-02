import { SITE } from "@/lib/site";

/**
 * The owner photo: one transparent cut-out, the same in every theme (the hero blends it per theme in CSS).
 * width/height are the file's real size (500x500): they only give the box its shape before the file has
 * loaded, so it sits in its final place from the first frame instead of jumping in when the file arrives.
 * It is always at the top of its page (home hero, about), so it loads with high priority.
 */
export function Portrait({ alt, className }: { alt: string; className: string }) {
  return <img src={SITE.portrait} alt={alt} width={500} height={500} fetchPriority="high" className={`${className} object-cover`} />;
}
