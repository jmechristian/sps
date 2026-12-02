import { ROOM_BLOCK_URL } from "@/lib/room-block";

export function HotelQr({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <img
        src="/hotel-room-block-qr.png"
        alt="QR code to book a room at the James F. Martin Inn"
        width={176}
        height={176}
        className="h-44 w-44 bg-white"
      />
      <a
        href={ROOM_BLOCK_URL}
        className="mt-3 block break-all text-sm text-navy underline decoration-orange underline-offset-4"
      >
        {ROOM_BLOCK_URL}
      </a>
    </div>
  );
}
