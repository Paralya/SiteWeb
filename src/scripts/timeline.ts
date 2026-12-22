/**
 * The scroll position is the only state: dragging the ruler scrolls the story, and the ruler follows the story.
 */
import { END, START, drawSky, moon, toDuration, toPixels } from "./sky";

interface Anchor {
	time: number;
	y: number;
	article: HTMLElement;
}

const find = <T extends Element = HTMLElement>(selector: string): T => document.querySelector<T>(selector)!;
const findAll = (selector: string, parent: ParentNode = document): HTMLElement[] => [...parent.querySelectorAll<HTMLElement>(selector)];

const sky = find("#sky");
const ruler = find("#ruler");
const track = find<SVGSVGElement>("#track");
const story = find("#story");
const articles = findAll("[data-event]");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const monthName = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

let zoom = 1;
let kind = "";
let now = START;
let needle = 0;
let anchors: Anchor[] = [];

if (location.hash) history.scrollRestoration = "manual";
render();
// Fonts change the height of the events, so a linked one is reached once they are in.
addEventListener("load", async () => {
	await document.fonts.ready;
	measure();
	openLinked();
	addEventListener("scrollend", shareCurrent);
});
addEventListener("hashchange", openLinked);

function openLinked(): void {
	const linked = articles.find(article => `#${article.id}` === location.hash);
	if (!linked) return;
	if (linked.hidden) {
		zoom = Math.max(zoom, Number(linked.dataset["level"]) - 1);
		kind = "";
		render();
	}
	reach(anchors.find(anchor => anchor.article === linked));
}

function render(): void {
	for (const article of articles) {
		article.hidden = Number(article.dataset["level"]) > zoom + 1 || (kind !== "" && article.dataset["kind"] !== kind);
	}
	for (const era of findAll("[data-era]")) era.hidden = !era.querySelector("[data-event]:not([hidden])");
	for (const button of findAll("[data-zoom]")) button.ariaPressed = `${button.dataset["zoom"] === `${zoom}`}`;
	for (const button of findAll("button[data-kind]")) button.ariaPressed = `${button.dataset["kind"] === kind}`;

	const stars = articles.filter(article => !article.hidden).map(article => ({
		id: article.id,
		time: Number(article.dataset["date"]),
		level: Number(article.dataset["level"]),
	}));
	const top = parseFloat(getComputedStyle(ruler).getPropertyValue("--stars-top"));
	track.setAttribute("width", `${toPixels(END, zoom)}`);
	track.setAttribute("height", `${ruler.clientHeight}`);
	track.innerHTML = drawSky(stars, zoom, ruler.clientHeight, top);
	ruler.ariaValueMax = `${stars.length}`;
	measure();
}

function measure(): void {
	const line = (getComputedStyle(sky).position === "sticky" ? sky.offsetHeight : 0) + innerHeight * 0.08;
	story.style.setProperty("--sky-line", `${line}px`);
	needle = find("#thread").offsetLeft;
	anchors = articles.filter(article => !article.hidden).map(article => ({
		time: Number(article.dataset["date"]),
		y: Math.floor(article.getBoundingClientRect().top + scrollY - line),
		article,
	}));
	follow();
}

function convert(value: number, from: "time" | "y", to: "time" | "y"): number {
	const next = anchors.findIndex(anchor => anchor[from] > value);
	if (next === 0) return anchors[0]![to];
	if (next < 0) return anchors.at(-1)![to];
	const [a, b] = [anchors[next - 1]!, anchors[next]!];
	return a[to] + ((value - a[from]) / (b[from] - a[from])) * (b[to] - a[to]);
}

function follow(): void {
	now = convert(scrollY, "y", "time");
	const index = Math.max(anchors.findLastIndex(anchor => anchor.y <= scrollY), 0);
	const { article } = anchors[index]!;
	const month = monthName.format(now).replace(/^./, letter => letter.toUpperCase());
	const era = article.closest<HTMLElement>("[data-era]")!.dataset["era"]!;

	for (const node of document.querySelectorAll(".current")) node.classList.remove("current");
	for (const node of [article, find<SVGElement>(`[data-star="${article.id}"]`)]) node.classList.add("current");
	track.style.transform = `translateX(${needle - toPixels(now, zoom)}px)`;
	find("#lit path").setAttribute("d", moon(now));
	find("#month").textContent = month;
	find("#era").textContent = era;
	ruler.ariaValueNow = `${index + 1}`;
	ruler.ariaValueText = `${month}, ${article.querySelector("h3")!.textContent}`;
}

function goTo(time: number): void {
	scrollTo({ top: convert(time, "time", "y"), behavior: "instant" });
}

function reach(anchor: Anchor | undefined, behavior: ScrollBehavior = "instant"): void {
	if (anchor) scrollTo({ top: anchor.y, behavior: calm.matches ? "instant" : behavior });
}

function step(direction: 1 | -1): void {
	reach(direction > 0 ? anchors.find(anchor => anchor.y > scrollY + 1) : anchors.findLast(anchor => anchor.y < scrollY - 1), "smooth");
}

let glide = 0;
let drag: { x: number; time: number; moved: number; speed: number; last: PointerEvent; star: string | undefined } | undefined;

ruler.addEventListener("pointerdown", event => {
	cancelAnimationFrame(glide);
	const star = (event.target as Element).closest<SVGElement>("[data-star]")?.dataset["star"];
	drag = { x: event.clientX, time: now, moved: 0, speed: 0, last: event, star };
	ruler.setPointerCapture(event.pointerId);
});
ruler.addEventListener("pointermove", event => {
	if (!drag) return;
	const speed = (event.clientX - drag.last.clientX) / Math.max(event.timeStamp - drag.last.timeStamp, 1);
	drag.moved = Math.max(drag.moved, Math.abs(event.clientX - drag.x));
	drag.speed = Math.min(Math.max(0.6 * speed + 0.4 * drag.speed, -2), 2);
	drag.last = event;
	goTo(drag.time - toDuration(event.clientX - drag.x, zoom));
});
ruler.addEventListener("pointercancel", () => (drag = undefined));
ruler.addEventListener("pointerup", event => {
	if (!drag) return;
	const { star, moved, speed, last } = drag;
	drag = undefined;
	if (star && moved < 5) reach(anchors.find(anchor => anchor.article.id === star), "smooth");
	else if (!calm.matches && event.timeStamp - last.timeStamp < 60) coast(now, speed, performance.now());
});

/** A flick keeps the ruler moving, and loses two thirds of its speed every 330 ms. */
function coast(time: number, speed: number, before: number): void {
	glide = requestAnimationFrame(frame => {
		const elapsed = Math.max(frame - before, 0);
		const next = Math.min(Math.max(time - toDuration(speed * elapsed, zoom), START), END);
		goTo(next);
		if (Math.abs(speed) > 0.03) coast(next, speed * Math.exp(-elapsed / 300), frame);
	});
}

ruler.addEventListener("wheel", event => {
	if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
	event.preventDefault();
	goTo(now + toDuration(event.deltaX, zoom));
}, { passive: false });
addEventListener("wheel", () => cancelAnimationFrame(glide), { passive: true });

ruler.addEventListener("keydown", event => {
	if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
	event.preventDefault();
	step(event.key === "ArrowRight" ? 1 : -1);
});

find("#controls").addEventListener("click", event => {
	const button = (event.target as Element).closest("button");
	if (!button) return;
	if (button.dataset["step"]) return step(button.dataset["step"] === "1" ? 1 : -1);

	const time = now;
	if (button.dataset["zoom"]) zoom = Number(button.dataset["zoom"]);
	else kind = kind === button.dataset["kind"] ? "" : button.dataset["kind"]!;
	render();
	goTo(time);
});

/** The address names the event on screen. */
function shareCurrent(): void {
	if (scrollY > 0) history.replaceState(null, "", `#${find("[data-event].current").id}`);
}

addEventListener("scroll", follow, { passive: true });
new ResizeObserver(render).observe(ruler);
new ResizeObserver(measure).observe(story);
