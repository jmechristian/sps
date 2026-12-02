export const ROOM_BLOCK_URL = "https://reservations.travelclick.com/110465?groupID=5509073";

export const ROOM_BLOCK_RELEASE = "March 8, 2026";

export const roomBlock = [
  { room: "Standard Executive King, Lakeside", rate: 155, monday: 10, tuesday: 7 },
  { room: "Standard Executive King, Golf side", rate: 155, monday: 16, tuesday: 8 },
  { room: "Standard Two Queen, Lakeside", rate: 165, monday: 8, tuesday: 1 },
  { room: "Standard Two Queen, Golf side", rate: 165, monday: 15, tuesday: 4 },
  { room: "King Suite, Golf side", rate: 175, monday: 1, tuesday: 1 },
  { room: "King Suite, Lakeside", rate: 175, monday: 4, tuesday: 2 },
  { room: "Double Queen Suite, Golf side", rate: 185, monday: 2, tuesday: 1 },
  { room: "Double Queen Suite, Lakeside", rate: 185, monday: 4, tuesday: 1 },
] as const;
