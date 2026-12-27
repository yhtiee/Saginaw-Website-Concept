/** Everything a person at the club would want to change is in this file. */
export const PAGES = [
  { id: "games", name: "Games" },
  { id: "seats", name: "Seats" },
  { id: "club", name: "The club" },
  { id: "youth", name: "Youth" },
  { id: "sponsors", name: "Sponsors" },
] as const;
export type PageId = (typeof PAGES)[number]["id"];

export const LINKS = {
  instagram: "https://www.instagram.com/saginaw_county_cavalry/",
  facebook: "https://www.facebook.com/profile.php/?id=61591240902708",
};

export type Game = { day: number; month: string; weekday: string; against: string; home: boolean };
/** Sample dates and opponents, in order. The league has not published the real schedule yet. */
export const GAMES: Game[] = [
  { day: 13, month: "March", weekday: "Saturday", against: "Ohio", home: true },
  { day: 20, month: "March", weekday: "Saturday", against: "Indiana", home: false },
  { day: 27, month: "March", weekday: "Saturday", against: "Illinois", home: true },
  { day: 30, month: "March", weekday: "Tuesday", against: "Ohio", home: false },
  { day: 3, month: "April", weekday: "Saturday", against: "Ohio", home: true },
];
export const TIME = "7:05 pm";
export const PRICE = 10; // dollars a seat, a sample
export const MOST = 8; // seats in one order

export const RIVALS = [
  { state: "Ohio", teams: 3 },
  { state: "Indiana", teams: 2 },
  { state: "Illinois", teams: 1 },
];

export const OWNERS = [
  { name: "Eugene Seals Jr.", about: "Team market owner. He also runs the Saginaw County Chamber of Commerce." },
  { name: "Willie McKether", about: "Partner" },
  { name: "Jimnesia Perkins", about: "Partner" },
];

/** The bleachers: 8 rows of 24. A phone shows the 14 seats in the middle of the lower 7 rows, so the white V is whole on both. */
export const ROWS = "ABCDEFGH", ACROSS = 24;
export const TAKEN = ["C3", "F3", "G4", "G5", "E9", "G8"];
export const FIRST_SEAT = "D18";
export const heldForKnights = (row: number, seat: number) => { const up = ROWS.length - 1 - row; return seat === ACROSS / 2 - up || seat === ACROSS / 2 + 1 + up; };
