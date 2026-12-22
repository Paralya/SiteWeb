import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { ERAS, KINDS } from "./data/labels";

const events = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/events" }),
	schema: z.strictObject({
		title: z.string(),
		date: z.coerce.date(),
		end: z.coerce.date().optional(),
		era: z.enum(ERAS.map(era => era.id)),
		kind: z.enum(Object.keys(KINDS) as (keyof typeof KINDS)[]),
		/** 1 shows at every zoom, 3 only at the closest one. */
		level: z.literal([1, 2, 3]),
		/** Id of the Discord message that proves the event, or another reference such as `guild:<id>`. */
		source: z.string(),
		/** YouTube id, whose thumbnail is `src/assets/videos/<id>.jpg`. */
		video: z.string().optional(),
		/** Caption of the picture `src/assets/events/<event id>.jpg`. */
		picture: z.string().optional(),
		summary: z.string(),
		facts: z.array(z.tuple([z.string(), z.string()])).default([]),
	}),
});

export const collections = { events };
