/** The working day shown in the diary and in the calendar, in hours. */
export const dayStart = 9;
export const dayEnd = 18;

export const hours = Array.from(
	{ length: dayEnd - dayStart },
	(_, index) => dayStart + index,
);

export type Service = "klasik" | "s lakem" | "s masáží" | "komplet";

export interface Appointment {
	/** Index of the weekday, Monday is 0. */
	day: number;
	/** Hours as a decimal number, 10.25 is a quarter past ten. */
	start: number;
	duration: number;
	firstName: string;
	lastName: string;
	service: Service;
}

export interface DiaryNote {
	day: number;
	start: number;
	/** Crossed out by hand. */
	struck?: string;
	text?: string;
	/** Something is missing or has to be done, written in red. */
	remark?: string;
	/** Slant of the handwriting in degrees. */
	tilt: number;
}

/* The scene shows the real application of a Czech client, so the sample data stay in Czech
   in both language versions, like the screenshots around them. */
export const weekdays = [
	{ name: "pondělí", date: 11 },
	{ name: "úterý", date: 12 },
	{ name: "středa", date: 13 },
	{ name: "čtvrtek", date: 14 },
	{ name: "pátek", date: 15 },
];

function appointment(
	day: number,
	start: number,
	duration: number,
	name: string,
	service: Service,
): Appointment {
	const [firstName = "", lastName = ""] = name.split(" ");
	return { day, start, duration, firstName, lastName, service };
}

export const appointments: Appointment[] = [
	appointment(0, 11, 0.75, "Lucie Otlaková", "s lakem"),
	appointment(0, 12.5, 1, "Jan Puchýřek", "komplet"),
	appointment(0, 14, 1, "Hana Mozolová", "s masáží"),
	appointment(1, 9, 0.75, "Petr Mozolek", "klasik"),
	appointment(1, 10.25, 0.75, "Barbora Patová", "s lakem"),
	appointment(1, 12, 1, "Karel Mozolák", "komplet"),
	appointment(1, 14, 0.75, "Iva Smolíková", "klasik"),
	appointment(2, 10, 0.75, "David Ztvrdlík", "klasik"),
	appointment(2, 11, 1, "Simona Nehtová", "komplet"),
	appointment(2, 13.5, 0.75, "Radka Mozolová", "s lakem"),
	appointment(3, 9, 0.75, "Pavel Otlak", "s lakem"),
	appointment(3, 10, 1, "Jitka Puchýřová", "komplet"),
	appointment(3, 13, 0.75, "Zdeněk Kuřík", "klasik"),
	appointment(3, 15.5, 1, "Olga Nártová", "s masáží"),
	appointment(4, 9, 0.75, "Vendula Nehtíková", "klasik"),
	appointment(4, 10, 0.75, "Roman Smolák", "s lakem"),
	appointment(4, 12.5, 1, "Renata Ploskonohá", "komplet"),
];

/** The same booking as in the screenshots booking-time.png and booking-confirmed.png. */
export const newAppointment = appointment(
	4,
	17,
	0.75,
	"Lenka Dvořáková",
	"s lakem",
);

export const diaryNotes: DiaryNote[] = [
	{ day: 0, start: 11, text: "Lucka O. v 11", tilt: -3 },
	{ day: 0, start: 12.25, text: "Puchýřek", remark: "tel.?", tilt: 2 },
	{ day: 0, start: 14, struck: "Hana 15", text: "14h", tilt: -2 },
	{ day: 1, start: 9, text: "Mozolek 9:00", tilt: 2 },
	{ day: 1, start: 10, struck: "Bára 10", text: "čtvrt!", tilt: -4 },
	{ day: 1, start: 12, text: "Karel M.", tilt: 3 },
	{ day: 1, start: 14, text: "Iva?", remark: "číslo?", tilt: -2 },
	{ day: 2, start: 10, text: "David Z. nebo čt?", tilt: 3 },
	{ day: 2, start: 11.25, text: "Simona", tilt: -3 },
	{ day: 2, start: 13.25, struck: "Radka", text: "přesun", tilt: -2 },
	{ day: 3, start: 9, text: "Otlak ráno", tilt: -4 },
	{ day: 3, start: 10, text: "Jitka P.", remark: "zavolat", tilt: 2 },
	{ day: 3, start: 13, struck: "Kuřík", text: "zrušil", tilt: -3 },
	{ day: 3, start: 15.25, text: "Olga N. půl 4", tilt: 2 },
	{ day: 4, start: 9, text: "Vendula 9h", tilt: -2 },
	{ day: 4, start: 10, text: "Smolák 10", tilt: 3 },
	{ day: 4, start: 12.25, text: "Renata", remark: "tel.??", tilt: -4 },
];

/** Distance from the top of the day as a percentage of its height. */
export function getTop(time: number): number {
	return ((time - dayStart) / (dayEnd - dayStart)) * 100;
}

export function getHeight(duration: number): number {
	return (duration / (dayEnd - dayStart)) * 100;
}

export function formatTime(time: number): string {
	const minutes = Math.round((time % 1) * 60);
	return `${Math.floor(time)}:${String(minutes).padStart(2, "0")}`;
}

export type SceneStep =
	"diary" | "calendar" | "booking" | "confirmed" | "booked" | "notified";

export interface SceneState {
	step: SceneStep;
	/** How far the diary page is turned, 0 to 1. */
	turn: number;
}

const turnStart = 0.057;
const turnEnd = 0.322;

/* The calendar waits until the turning page has cleared the words. Every step starts at its own place in the scroll, none after a delay. So whoever leaves the scene
   has scrolled past the notification, however fast. */
const stepStarts: [SceneStep, number][] = [
	["notified", 0.81],
	["booked", 0.725],
	["confirmed", 0.615],
	["booking", 0.483],
	["calendar", 0.285],
];

function easeInOut(value: number): number {
	return value < 0.5 ? 2 * value ** 2 : 1 - (2 - 2 * value) ** 2 / 2;
}

/** State of the scene for the scrolled part of it, 0 to 1. */
export function getSceneState(progress: number): SceneState {
	const linearTurn = (progress - turnStart) / (turnEnd - turnStart);
	return {
		step: stepStarts.find(([, start]) => progress >= start)?.[0] ?? "diary",
		turn: easeInOut(Math.min(1, Math.max(0, linearTurn))),
	};
}
