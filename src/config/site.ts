/**
 * Everything couple-specific lives here, so the page never needs to be edited
 * just to change a date, a place or a colour.
 */
export type Palette = "cream" | "blush";

export const site = {
  couple: { first: "Aimee", second: "Omar" },

  /** Ceremony start, 2 February 2027 at 3:00 PM Philippine time. Used by the countdown. */
  weddingDate: "2027-02-02T15:00:00+08:00",
  weddingDateLabel: "Tuesday · 2 February 2027",
  weddingDateShort: "02 · 02 · 2027",
  /** When the day wraps up. Only used for "Add to calendar". */
  weddingEndDate: "2027-02-02T21:00:00+08:00",

  /** The short details block in the confirmation email, one line each. */
  emailDetails: ["Tuesday • February 2 2027", "Savanna Farm • Tagaytay", "3PM • Arrive by 2:30PM"],

  /** Gift guide at the end of the confirmation email. Images live in public/images. */
  gifts: {
    title: "Gift guide",
    paragraphs: [
      "Your presence is the most meaningful gift of all.",
      "However, if you wish to bless us with something extra, a cash gift to help us begin our next chapter together would be truly appreciated.",
      "To make it easier for you, we've provided the option to transfer funds to our GCash or UnionBank account.",
    ],
    options: [
      { label: "GCash", image: "/images/gift-gcash.jpg", width: 600, height: 1017 },
      { label: "UnionBank", image: "/images/gift-unionbank.jpg", width: 600, height: 650 },
    ],
  },

  /** Guests can check themselves in at /checkin from this moment (admins can any time). Override with CHECKIN_OPENS_AT. */
  checkInOpensAt: "2027-02-02T12:00:00+08:00",

  venue: {
    name: "Savanna Farm Tagaytay",
    area: "Alfonso, Cavite · near Tagaytay",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Savanna+Farm+Tagaytay+Alfonso+Cavite",
  },

  /** Order of the day. `icon` picks one of the line icons in components/Icons.tsx. */
  itinerary: [
    { time: "2:30 PM", title: "Gathering", note: "Arrive, settle in and take in the view", icon: "people" },
    { time: "3:00 PM", title: "Ceremony", note: "", icon: "rings" },
    { time: "4:00 PM", title: "Cocktail time", note: "", icon: "glass" },
    { time: "5:00 PM", title: "Reception", note: "", icon: "sparkle" },
    { time: "6:00 PM", title: "Dinner", note: "", icon: "dinner" },
  ],
  arrivalNote: "Please arrive by 2:30 PM",

  rsvpDeadlineLabel: "15 January 2027",

  /** Strict headcount. Overridable with the CAPACITY env var. */
  capacity: 150,

  /** "cream" or "blush". Preview the other one with ?palette=blush in the URL. */
  palette: "cream" as Palette,

  /** Background song behind the floating play button. The file lives in public/music. */
  music: {
    src: "/music/palagi-violin.mp3",
    title: "Palagi",
    artist: "TJ Monterde (violin cover by BOJO)",
  },

  /** The guest photo gallery stays hidden (404) until this moment. Override with GALLERY_OPENS_AT. */
  galleryOpensAt: "2027-02-02T23:00:00+08:00",
} as const;

export const coupleNames = `${site.couple.first} & ${site.couple.second}`;

export function getCapacity(): number {
  const fromEnv = Number(process.env.CAPACITY);
  return Number.isFinite(fromEnv) && fromEnv > 0 ? fromEnv : site.capacity;
}
