"use client";

import { useBookingModal } from "@/components/foredrag/booking-modal-provider";
import { PrimaryButton, SecondaryButton } from "@/components/ui/button";

type BookButtonProps = {
  /** Talk to preselect in the booking window. */
  slug?: string;
  variant?: "primary" | "secondary";
  surface?: "light" | "dark";
  className?: string;
  children: React.ReactNode;
};

/** Opens the booking window on top of the current page. */
export function BookButton({
  slug,
  variant = "primary",
  surface = "light",
  className,
  children,
}: BookButtonProps) {
  const { openBooking } = useBookingModal();
  const Button = variant === "primary" ? PrimaryButton : SecondaryButton;

  return (
    <Button
      type="button"
      surface={surface}
      className={className}
      aria-haspopup="dialog"
      onClick={() => openBooking(slug)}
    >
      {children}
    </Button>
  );
}
