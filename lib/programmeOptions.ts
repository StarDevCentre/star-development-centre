import {developmentSchedule, programmes, programmeForAge} from "./siteData";

export const playerAges = Array.from({length: 14}, (_, i) => i + 5);
export const sparksFee = 5;
export const sparksTime = "4–5pm";
export const sparksVenues = [
  {
    id: "bridgwater", town: "Bridgwater", day: "Monday", name: "Pawlett Pavilion",
    address: "38 Gaunts Road, Pawlett, Bridgwater, Somerset TA6 4SB",
    destination: "Pawlett Pavilion, 38 Gaunts Road, Pawlett, TA6 4SB",
    start: "18 January 2027", sessionPrefix: "sparks-pawlett-"
  },
  {
    id: "taunton", town: "Taunton", day: "Tuesday", name: "Galmington Park",
    address: "Galmington Park, Taunton, Somerset",
    destination: "Galmington Recreation Ground, Taunton, Somerset",
    start: "", sessionPrefix: "sparks-"
  }
] as const;

const sparksAges = [
  {minAge: 5, maxAge: 7, focus: "Discover football through movement, simple games and plenty of time on the ball."},
  {minAge: 8, maxAge: 10, focus: "Build ball skills, confidence and teamwork through enjoyable football challenges."}
];

// Keep the original enquiry identifiers for both venues, including the unprefixed Taunton groups.
export const sparksGroups = sparksVenues.flatMap(venue => sparksAges.map(age => ({
  ...age, venue, slug: "sparks", title: "STAR Sparks",
  id: venue.sessionPrefix + age.minAge + "-" + age.maxAge,
  schedule: venue.name + ", " + venue.town + " · " + venue.day + " · " + sparksTime + (venue.start ? " · From " + venue.start : "")
})));

export function sparksHref(id: string, minAge?: number) {
  const venue = sparksVenues.find(v => v.id === id);
  const params = new URLSearchParams();
  if (venue) params.set("location", venue.id);
  if (minAge === 8 || minAge === 5) params.set("group", minAge === 8 ? "8-10" : "5-7");
  return "/programmes/sparks" + (params.size ? "?" + params.toString() : "") + "#groups";
}

export const groupSessions = [
  ...sparksGroups,
  {id: "development-11-13", slug: "development", title: "Development Group", minAge: 11, maxAge: 13, schedule: developmentSchedule, focus: "Practise technique, awareness and decisions with other girls at a similar stage."},
  {id: "development-14-16", slug: "development", title: "Development Group", minAge: 14, maxAge: 16, schedule: developmentSchedule, focus: "Develop technique and game understanding through realistic football situations."}
];

export const programmeDetails: Record<string, {intro: string; fit: string; includes: string[]; duration: string; format: string; schedule: string; note: string}> = {
  "one-to-one": {
    intro: "Time and attention for one player. We agree a focus together, build the session around her game and give her something clear to try in her next practice or match.",
    fit: "Girls aged 11–18 who want personal coaching, whether that means growing in confidence, improving a skill or working towards a football ambition.",
    includes: ["60 minutes of individual coaching", "A session focus agreed with the player", "Practice linked to her position and match situations", "Practical feedback and clear next steps", "STAR members’ pack after five sessions"],
    duration: "60 minutes", format: "Individual sessions", schedule: "Dates and times arranged individually with STAR.", note: "Sessions can be arranged around her needs and availability, without committing to a full programme."
  },
  flyers: {
    intro: "Consistent individual coaching for younger players, with a plan that develops as their confidence, skills and interests grow.",
    fit: "Girls aged 7–10 who would benefit from individual attention and a structured programme.",
    includes: ["16 weekly one-hour individual sessions", "Initial assessment and Individual Development Plan", "Monthly progress reports and regular reviews", "STAR members’ pack on joining"],
    duration: "60 minutes", format: "16-week programme", schedule: "One individual session each week, arranged with STAR.", note: "Goals and challenges are agreed with the player and develop at a pace that suits her."
  },
  prestige: {
    intro: "Elite individual coaching built around her position, match decisions and goals, with regular reviews alongside her club football.",
    fit: "Girls aged 11–18 seeking a longer programme, from greater confidence in their club game to preparation for a new challenge.",
    includes: ["24 weekly 90-minute sessions, mainly one to one", "Initial assessment and Individual Development Plan", "Monthly reports, regular reviews and parent involvement", "Targeted independent development work", "Video feedback and pathway preparation where useful", "STAR members’ pack on joining"],
    duration: "90 minutes", format: "24-week programme", schedule: "One session each week, arranged with STAR.", note: "The player’s goals guide the programme. Trials, academy selection and placements are never guaranteed."
  },
  "season-support": {
    intro: "Connect individual development with the player’s own team. Club visits and match observations help us understand her role and the situations she faces.",
    fit: "Players already involved in club football who want support applying their development goals in their team environment.",
    includes: ["Club training visits, usually around monthly", "30 minutes of individual work during an agreed club visit", "Two match observations across the season", "Practical feedback to inform future coaching"],
    duration: "By arrangement", format: "Club & match support", schedule: "Visits agreed with the family, STAR and the club.", note: "Travel, club access and match arrangements are confirmed before a visit is booked."
  }
};

export type FinderGoal = "start" | "group" | "individual" | "match";
export const finderGoals: {value: FinderGoal; label: string}[] = [
  {value: "start", label: "Build confidence and enjoy football"},
  {value: "group", label: "Develop skills with other players"},
  {value: "individual", label: "Work towards individual football goals"},
  {value: "match", label: "Get feedback from club match performances"}
];

export function findProgrammeMatches(age: number, goal: FinderGoal) {
  const order = goal === "group" ? ["sparks", "development"]
    : goal === "individual" ? ["one-to-one", "flyers", "prestige"]
    : goal === "match" ? ["season-support", "one-to-one", "prestige"]
    : ["sparks", "development", "one-to-one", "flyers"];
  const reasons: Record<string, string> = {
    sparks: "A welcoming group setting to enjoy football and grow in confidence.",
    development: "Group practice with opportunities to try skills and decisions alongside other players.",
    "one-to-one": goal === "match" ? "Individual sessions can focus on a specific situation from the player’s club game." : "Personal attention and sessions shaped around the player’s own goals, with flexible arrangements.",
    flyers: "A structured individual programme designed for younger players, with regular progress reviews.",
    prestige: "A 24-week elite programme for individual coaching, match decisions and regular progress reviews.",
    "season-support": "Club visits and match observations connect feedback directly to the player’s team football."
  };
  return order.flatMap(slug => {
    const programme = programmes.find(p => p.slug === slug);
    return programme && programmeForAge(slug, age) ? [{...programme, reason: reasons[slug]}] : [];
  });
}

export function programmeEnquiryHref(slug = "", age?: number, sessionId?: string) {
  const params = new URLSearchParams();
  if (programmes.some(p => p.slug === slug)) params.set("programme", slug);
  if (age && playerAges.includes(age)) params.set("age", String(age));
  if (groupSessions.some(g => g.id === sessionId && g.slug === slug)) params.set("session", sessionId!);
  return "/contact" + (params.size ? "?" + params.toString() : "");
}

export function programmeSignInReturn(value: unknown) {
  return value === "programmes" || value === "finder" ? "/find-your-programme" as const : undefined;
}

