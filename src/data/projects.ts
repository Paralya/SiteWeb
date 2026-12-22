import type { KINDS } from "./labels";

export const FATES = {
	vivant: "Toujours vivant",
	suite: "Une suite est prévue",
	termine: "Terminé",
	jamais: "Jamais sorti",
} as const;

export interface Project {
	name: string;
	kind: keyof typeof KINDS;
	fate: keyof typeof FATES;
	/** Without a start, nothing dates the project and it gets no bar. */
	start?: string;
	/** Without an end, the project is still going. */
	end?: string;
	text: string;
	became: string;
	/** Event of the timeline that tells more. */
	event?: string;
}

export const PROJECTS: Project[] = [
	{
		name: "Switch V2", kind: "projet", fate: "vivant", start: "2026-12-26", event: "switch-v2",
		text: "Des mini-jeux qui s'enchaînent, et les joueurs votent pour choisir le suivant.",
		became: "Elle sort le 26 décembre 2026, sur switch.paralya.fr.",
	},
	{
		name: "Stardust Fragment", kind: "minecraft", fate: "vivant", start: "2018-07-26", event: "stardust-v4",
		text: "Un skyblock développé en quatre jours, avec ses machines, ses dimensions et ses boss.",
		became: "Un datapack à installer chez soi, réécrit de zéro pour sa quatrième version.",
	},
	{
		name: "Loup-Garou", kind: "animation", fate: "vivant", start: "2018-06-27", event: "loup-garou-noel-2023",
		text: "Des parties écrites de plusieurs jours, avec jusqu'à 35 joueurs.",
		became: "Un bot maison, ParalyaLG, écrit par e_ψ_lon pour gérer les parties.",
	},
	{
		name: "Spectres Game et Traitors Game", kind: "minecraft", fate: "vivant", start: "2018-06-12", event: "spectre-game",
		text: "Deux jeux de rôles cachés, imaginés par Luxio et joués en vocal sur la V1.",
		became: "Deux des mini-jeux les plus joués du Switch.",
	},
	{
		name: "StatArena", kind: "animation", fate: "suite", start: "2026-06-26", end: "2026-07-15", event: "stat-arena",
		text: "Dix épreuves où il faut deviner ce que feront les autres.",
		became: "Une version 2.0 est en préparation.",
	},
	{
		name: "ChooseTheRightPath", kind: "animation", fate: "suite", event: "choose-the-right-path",
		text: "Une histoire commencée en janvier 2023, dont les joueurs choisissent la suite en équipes de deux.",
		became: "La fin de l'histoire est prévue pour 2027.",
	},
	{
		name: "Switch V1", kind: "projet", fate: "termine", start: "2022-08-22", end: "2026-12-26", event: "switch-reecrit",
		text: "Commencé en même temps que Paralya V2, avec quatre jeux prêts dès le premier mois.",
		became: "Plus de 40 mini-jeux et plus de 4 000 parties plus tard, la V2 prend le relais.",
	},
	{
		name: "King's Game", kind: "animation", fate: "termine", start: "2018-06-03", end: "2022-07-31", event: "dernier-kings-game",
		text: "Le Roi donne un ordre, et ceux qui n'obéissent pas sont éliminés.",
		became: "Il a rouvert deux ans plus tard sous la forme d'une école.",
	},
	{
		name: "King's Game Academy", kind: "animation", fate: "termine", start: "2024-11-17", end: "2026-11-20", event: "finale-kga",
		text: "Des ordres, des notes sur 20 et des bulletins, pour 19 élèves.",
		became: "Un champion, après deux ans de jeu.",
	},
	{
		name: "BatteryWar", kind: "animation", fate: "termine", start: "2021-08-15", end: "2022-06-21", event: "battery-war",
		text: "Un battle royale écrit, où chaque sort coûte de l'énergie.",
		became: "Plusieurs parties, la dernière en juin 2022.",
	},
	{
		name: "Friend's Cube", kind: "minecraft", fate: "termine", start: "2017-12-13", end: "2020-06-30", event: "friends-cube",
		text: "Le serveur de mini-jeux de Stoupy, entièrement en command blocks.",
		became: "L'un des quatre serveurs de jeu de Paralya, fermé avec la V1.",
	},
	{
		name: "GiletsJaunesUHC", kind: "minecraft", fate: "termine", start: "2018-11-30", end: "2020-06-30", event: "gilets-jaunes-uhc",
		text: "Une partie de survie à rôles cachés, inspirée de l'actualité.",
		became: "Toutes ses versions sont publiques depuis juin 2020.",
	},
	{
		name: "MarioKart", kind: "minecraft", fate: "termine", start: "2018-04-02", end: "2019-08-24", event: "mariokart-en-command-blocks",
		text: "Des courses de karts, avec plus de 17 000 command blocks.",
		became: "Stoupy l'a refait en 2022 pour le Switch, sous le nom de Kart Racer.",
	},
	{
		name: "PvPBox et MineOfDuty", kind: "minecraft", fate: "termine", start: "2018-07-26", end: "2020-06-30", event: "mine-of-duty",
		text: "Des arènes de combat, et une version de Call of Duty avec ses bonus d'éliminations.",
		became: "Fermés avec la V1.",
	},
	{
		name: "Switch, la version 0.1", kind: "minecraft", fate: "termine", start: "2019-04-01", end: "2020-06-30", event: "premier-switch",
		text: "Un serveur dont la map change chaque semaine.",
		became: "Le nom et l'idée ont donné le Switch, trois ans plus tard.",
	},
	{
		name: "WesternTarget", kind: "minecraft", fate: "termine", event: "western-target",
		text: "Un mode UHC imaginé par Luxio en 2019, où cow-boys et Indiens s'affrontent.",
		became: "La première partie publique est gagnée par les Indiens.",
	},
	{
		name: "Serveurs agar.io", kind: "communaute", fate: "termine", start: "2019-01-16", end: "2020-06-30", event: "agar-io",
		text: "Des règles accélérées, et 40 bots pour ne jamais jouer seul.",
		became: "Arrêtés le même jour que le serveur Minecraft.",
	},
	{
		name: "Paralya Animations", kind: "animation", fate: "termine", start: "2019-01-20", end: "2021-12-22", event: "paralya-animations",
		text: "Un Discord entier pour les animations hors de Minecraft.",
		became: "Il a disparu avec ses salons. Sa dernière trace date de décembre 2021.",
	},
	{
		name: "Paralya V2", kind: "minecraft", fate: "termine", start: "2022-08-13", end: "2023-02-20", event: "ouverture-v2",
		text: "Un serveur de factions bâti sur des datapacks publics.",
		became: "Le Switch, né en parallèle, lui a survécu.",
	},
	{
		name: "Lightium", kind: "projet", fate: "jamais", start: "2019-02-24", end: "2019-08-24", event: "prison",
		text: "Un serveur Prison avec ses propres minerais, donjons et dimensions.",
		became: "Abandonné au bout de six mois. Son nom a resservi sur Paralya V2.",
	},
	{
		name: "Le Donjon des Ténèbres", kind: "projet", fate: "jamais",
		text: "Une animation originale, annoncée par Stoupy pour le début de 2023.",
		became: "Elle n'a pas vu le jour.",
	},
	{
		name: "DonjonUHC et SkyGrid", kind: "projet", fate: "jamais", event: "projets-abandonnes",
		text: "Deux autres serveurs prévus pour la V1.",
		became: "Arrêtés le même jour que Lightium.",
	},
];
