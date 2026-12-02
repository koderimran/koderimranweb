import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, BarChart3, Layers, LayoutTemplate, Megaphone, Wallet, X } from "lucide-react";
import { BUNDLE } from "@/lib/bundle";

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;

/**
 * "View Bundle Package" button and its popup. The popup sits in the middle of the viewport (a scrollable,
 * grid-centred overlay, the Radix recipe, so a short phone screen scrolls instead of clipping) and leads to
 * the package page. Radix gives it the focus trap, Escape to close, scroll lock and focus return.
 * The overlay and card match the compare-packages popup in Sections.tsx.
 */
export function BundleModal() {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <button type="button" className="btn btn-lg btn-signal w-full md:w-auto">
          View Bundle Package <Layers className="size-4" aria-hidden="true" />
        </button>
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="bundle-modal-overlay fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/65 p-3 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 sm:p-5">
          <DialogPrimitive.Content className="bundle-modal relative w-full max-w-lg rounded-2xl border bg-card shadow-2xl duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 sm:rounded-3xl">
            <div className="px-5 pb-5 pt-6 sm:px-8 sm:pb-8 sm:pt-8">
              <p className="eyebrow">Bundle package</p>
              <DialogPrimitive.Title className="mt-2 pr-10 font-display text-2xl font-bold leading-tight tracking-tight sm:text-[1.7rem]">
                {BUNDLE.name}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-3 leading-relaxed text-muted-foreground">{BUNDLE.summary}</DialogPrimitive.Description>

              <ul className="mt-6 space-y-3">
                {BUNDLE.parts.map((part) => {
                  const Icon = PART_ICONS[part.key];
                  return (
                    <li key={part.key} className="flex items-start gap-3.5 rounded-2xl border bg-background p-3.5 sm:p-4">
                      <span className="service-icon-tile grid size-11 shrink-0 place-items-center rounded-xl border" aria-hidden="true">
                        <Icon className="size-5" strokeWidth={1.7} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold leading-snug">{part.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{part.summary}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-5 flex items-center gap-2.5 text-sm font-medium">
                <Wallet className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                Scope-based quote, confirmed after a free call
              </p>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <DialogPrimitive.Close asChild>
                  <button type="button" className="btn btn-lg btn-outline">Close</button>
                </DialogPrimitive.Close>
                <DialogPrimitive.Close asChild>
                  <Link to={BUNDLE.path} className="btn btn-lg btn-ink">
                    View package details <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                  </Link>
                </DialogPrimitive.Close>
              </div>
            </div>

            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute right-3 top-3 grid size-9 place-items-center rounded-full border text-muted-foreground transition hover:bg-muted hover:text-foreground sm:right-4 sm:top-4"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
