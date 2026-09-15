"use client";

import { useQuoteModal } from "@/lib/quote-modal-context";
import type { ButtonHTMLAttributes } from "react";

// A styled trigger for opening the quote modal — used in place of the
// reference's `<a href="#quote" data-open-quote>` anchors, since these are
// actions (open a dialog), not navigation. Pass an existing onClick (e.g.
// the drawer closing itself) and it still runs before the modal opens.
export function QuoteTrigger({
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openModal } = useQuoteModal();

  return (
    <button
      type="button"
      {...props}
      onClick={(e) => {
        onClick?.(e);
        openModal();
      }}
    />
  );
}
