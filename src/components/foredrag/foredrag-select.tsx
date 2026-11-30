"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type Option = { value: string; label: string; hint?: string };

type ForedragSelectProps = {
  /** Name of the hidden input, so the value is part of the form data. */
  name: string;
  labelId: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

/**
 * A dropdown styled like the rest of the site, instead of the browser's own.
 * Works with mouse, touch and keyboard (arrows, Home/End, Enter, Escape).
 */
export function ForedragSelect({
  name,
  labelId,
  options,
  value,
  onChange,
  disabled,
}: ForedragSelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];

  // Close when clicking or tapping outside.
  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  // Keep the highlighted option in view while using the arrow keys.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function openList() {
    setActive(selectedIndex);
    setOpen(true);
    requestAnimationFrame(() => listRef.current?.focus());
  }

  function choose(index: number) {
    onChange(options[index].value);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function handleListKeyDown(event: React.KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => Math.min(options.length - 1, index + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => Math.max(0, index - 1));
        break;
      case "Home":
        event.preventDefault();
        setActive(0);
        break;
      case "End":
        event.preventDefault();
        setActive(options.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(active);
        break;
      case "Escape":
        // Close only the list, not the booking window around it.
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${labelId} ${id}-value`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openList();
          }
        }}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-3 rounded-[10px] border bg-white/70 px-3 py-2 text-left text-navy outline-none transition-colors focus-visible:border-coral disabled:opacity-60",
          open ? "border-coral" : "border-navy/15",
        )}
      >
        <span id={`${id}-value`} className="min-w-0">
          <span className="block truncate font-medium">{selected.label}</span>
          {selected.hint ? (
            <span className="block truncate text-xs text-navy/60">{selected.hint}</span>
          ) : null}
        </span>
        <ChevronDown
          className={cn("size-4 shrink-0 text-navy/60 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${id}-option-${active}`}
          onKeyDown={handleListKeyDown}
          className="absolute inset-x-0 top-full z-20 mt-1.5 max-h-72 overflow-y-auto rounded-[12px] border border-navy/10 bg-cream-light p-1.5 shadow-[0_16px_40px_rgb(26_50_63_/_18%)] outline-none"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value || "none"}
                id={`${id}-option-${index}`}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActive(index)}
                onClick={() => choose(index)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2",
                  index === active && "bg-cream-dark",
                )}
              >
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block font-medium",
                      isSelected ? "text-coral-dark" : "text-navy",
                    )}
                  >
                    {option.label}
                  </span>
                  {option.hint ? (
                    <span className="block text-xs text-navy/60">{option.hint}</span>
                  ) : null}
                </span>
                {isSelected ? (
                  <Check className="size-4 shrink-0 text-coral-dark" aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
