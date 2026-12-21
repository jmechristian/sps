import { ROOM_BLOCK_URL } from "@/lib/room-block";

export function HotelQr({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <img
        src="/hotel-room-block-qr.png"
        alt="QR code to book a room at the James F. Martin Inn"
        width={176}
        height={176}
        style={{ width: 176, height: 176, background: "#fff" }}
      />
      <a href={ROOM_BLOCK_URL} className="text-link" style={{ marginTop: 12, overflowWrap: "anywhere" }}>
        {ROOM_BLOCK_URL}
      </a>
    </div>
  );
}
