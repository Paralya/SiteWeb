import activity from "../data/activity.json";

export interface Star {
	id: string;
	time: number;
	level: number;
}

const MONTH = 2_629_800_000;
const months = Object.entries(activity).map(([month, count]) => ({ time: Date.parse(`${month}-15`), count }));

export const START = Date.UTC(2017, 9, 1);
export const END = Math.max(...months.map(month => month.time)) + 1.5 * MONTH;

/** Width of a month, in pixels, at each zoom. */
const SCALES = [11, 20, 36] as const;
const RADII = [0, 11, 8, 5];

export const toPixels = (time: number, zoom: number): number => ((time - START) / MONTH) * SCALES[zoom]!;
export const toDuration = (pixels: number, zoom: number): number => (pixels / SCALES[zoom]!) * MONTH;

const random = (index: number, seed: number): number => Math.abs(Math.sin(index * 12.9898 + seed) * 43758.5453) % 1;

/** Fills the ruler: one star per event, over clouds as high as the number of messages of each month. */
export function drawSky(track: SVGSVGElement, stars: Star[], zoom: number, height: number, top: number): void {
	const width = toPixels(END, zoom);
	track.setAttribute("width", `${width}`);
	track.setAttribute("height", `${height}`);

	const dust = Array.from({ length: 420 }, (_, i) => {
		const [x, y] = [random(i, 1) * width, random(i, 2) * height * 0.8];
		return `<circle cx="${x}" cy="${y}" r="${0.5 + (i % 3) * 0.4}" opacity="${0.25 + (i % 4) * 0.12}"/>`;
	});
	const shapes = stars.map(({ id, time, level }, i) => {
		const [x, y, r] = [toPixels(time, zoom), top + random(i, 3) * (height * 0.62 - top), RADII[level]!];
		const q = r / 4;
		const path = `M${x} ${y - r}l${q} ${r - q} ${r - q} ${q} ${q - r} ${q} ${-q} ${r - q} ${-q} ${q - r} ${q - r} ${-q} ${r - q} ${-q}z`;
		return `<g data-star="${id}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><path d="${path}"/></g>`;
	});
	const first = new Date(START).getUTCFullYear() + 1;
	const years = Array.from({ length: new Date(END).getUTCFullYear() - first + 1 }, (_, i) => {
		const x = toPixels(Date.UTC(first + i, 0, 1), zoom);
		return `<line x1="${x}" x2="${x}" y1="${height - 22}" y2="${height}"/><text x="${x + 6}" y="${height - 8}">${first + i}</text>`;
	});

	track.innerHTML = `<g class="dust">${dust.join("")}</g>
		<path class="far" d="${clouds(zoom, height, 0.5, 26)}"/><path class="near" d="${clouds(zoom, height, 0.42, 0)}"/>
		<g class="stars">${shapes.join("")}</g><g class="years">${years.join("")}</g>`;
}

/** The square root keeps the quiet months visible next to a month of 25,000 messages. */
function clouds(zoom: number, height: number, scale: number, offset: number): string {
	const highest = Math.max(...months.map(month => month.count));
	const points = [{ time: Date.UTC(2017, 11, 1), count: 0 }, ...months].map(({ time, count }) => ({
		x: toPixels(time, zoom) + offset,
		y: height - 14 - Math.sqrt(count / highest) * height * scale,
	}));

	const [start, ...rest] = points;
	let previous = start!;
	let path = `M${previous.x} ${height}V${previous.y}`;
	for (const point of rest) {
		const middle = (previous.x + point.x) / 2;
		path += `C${middle} ${previous.y} ${middle} ${point.y} ${point.x} ${point.y}`;
		previous = point;
	}
	return `${path}V${height}Z`;
}

/** The lit part of a moon of radius 48 centred on (50, 50), full in the middle of each year. */
export function moon(time: number): string {
	const phase = (time / (12 * MONTH)) % 1;
	const bend = Math.cos(phase * 2 * Math.PI) * 48;
	const growing = phase < 0.5;
	return `M50 2A48 48 0 0 ${growing ? 1 : 0} 50 98A${Math.abs(bend)} 48 0 0 ${bend > 0 === growing ? 0 : 1} 50 2Z`;
}
