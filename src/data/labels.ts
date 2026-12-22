export const ERAS = [
	{ id: "avant", name: "Avant Paralya", years: "2016 - 2017", intro: "Deux serveurs qui ne se connaissent pas encore." },
	{ id: "luxium", name: "Luxium", years: "Décembre 2017 - avril 2018", intro: "Quatre mois pour passer d'un salon vide à 500 membres." },
	{ id: "v1", name: "Paralya V1", years: "2018 - 2020", intro: "Un serveur Minecraft fait maison, un command block après l'autre." },
	{ id: "discord", name: "Le Discord prend le relais", years: "2020 - 2022", intro: "Le serveur a fermé. Le groupe, lui, est resté." },
	{ id: "v2", name: "Paralya V2", years: "Août 2022 - février 2023", intro: "Un retour sur Minecraft, court et ambitieux." },
	{ id: "animations", name: "Les grandes animations", years: "2023 - 2024", intro: "Des parties de plusieurs jours, et des milliers de messages." },
	{ id: "aujourdhui", name: "Aujourd'hui", years: "Depuis 2025", intro: "Une petite communauté qui joue toujours ensemble." },
] as const;

export const KINDS = {
	minecraft: "Minecraft",
	animation: "Animations",
	communaute: "Communauté",
	projet: "Projets",
} as const;

/** Keeps French punctuation on the line of the word it follows. */
export const french = (text: string): string => text.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
