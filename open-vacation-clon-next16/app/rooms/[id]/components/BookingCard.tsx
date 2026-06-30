"use client";

import { useState } from "react";

type BookingCardProps = {
  pricePerNight: number;
};

export const BookingCard = ({ pricePerNight }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);

  const decrease = () => setGuests((value) => Math.max(1, value - 1));
  const increase = () => setGuests((value) => Math.min(6, value + 1));

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-md">
      <p className="text-2xl font-semibold text-zinc-900">
        ${pricePerNight} <span className="text-sm font-normal text-gray-500">/ noche</span>
      </p>

      <div className="mt-5 space-y-2">
        <p className="text-sm font-medium text-zinc-700">Huéspedes</p>
        <div className="flex items-center justify-between rounded-xl border border-gray-300 p-2">
          <button
            type="button"
            onClick={decrease}
            className="h-9 w-9 rounded-full border border-gray-300 text-lg transition hover:bg-gray-50"
          >
            -
          </button>
          <span className="text-base font-semibold text-zinc-900">{guests}</span>
          <button
            type="button"
            onClick={increase}
            className="h-9 w-9 rounded-full border border-gray-300 text-lg transition hover:bg-gray-50"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="mt-5 w-full rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
      >
        Reservar ahora
      </button>
    </aside>
  );
};
