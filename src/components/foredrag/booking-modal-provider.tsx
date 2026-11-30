"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { BookingModal } from "@/components/foredrag/booking-modal";

type BookingModalContextValue = {
  /** Open the booking window, optionally with a talk already chosen. */
  openBooking: (slug?: string) => void;
};

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [slug, setSlug] = useState<string | undefined>();
  // A new key per opening gives a fresh, empty form every time.
  const [session, setSession] = useState(0);

  const openBooking = useCallback((nextSlug?: string) => {
    setSlug(nextSlug);
    setSession((value) => value + 1);
    setOpen(true);
  }, []);
  const closeBooking = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      <BookingModal key={session} open={open} initialSlug={slug} onClose={closeBooking} />
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const context = useContext(BookingModalContext);

  if (!context) {
    throw new Error("useBookingModal must be used within BookingModalProvider");
  }

  return context;
}
