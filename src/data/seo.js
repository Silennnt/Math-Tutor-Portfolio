// Tytuły, opisy i dane strukturalne podstron. Korzysta z nich aplikacja (zmiana tytułu
// przy nawigacji) i scripts/prerender.mjs (gotowy HTML, sitemap.xml).

export const SITE = "https://dcmath.edu.pl";

export const PAGES = {
	"/": {
		title: "Korepetycje z matematyki Radzionków i online | DC Math",
		description:
			"Korepetycje z matematyki w Radzionkowie i okolicach (Bytom, Piekary Śląskie, Tarnowskie Góry) oraz online w całej Polsce. Matura podstawowa i rozszerzona, liceum i technikum.",
	},
	"/arkusze": {
		title: "Arkusze maturalne z matematyki CKE z zasadami oceniania | DC Math",
		description:
			"Arkusze CKE z matematyki w jednym miejscu: matury majowe i próbne, poziom podstawowy i rozszerzony, formuła 2023 i 2015, z oficjalnymi zasadami oceniania w PDF.",
		nazwa: "Arkusze CKE",
	},
	"/wzory": {
		title: "Wzory maturalne z matematyki: karta wzorów CKE | DC Math",
		description:
			"Wzory na maturę z matematyki: karta wzorów CKE w czytelnej formie, tabela wartości trygonometrycznych oraz przydatne wzory spoza karty dla podstawy i rozszerzenia.",
		nazwa: "Wzory maturalne",
	},
};

const firma = {
	"@type": ["LocalBusiness", "EducationalOrganization"],
	"@id": `${SITE}/#firma`,
	name: "DC Math",
	description: PAGES["/"].description,
	url: `${SITE}/`,
	image: `${SITE}/og-image.jpg`,
	telephone: "+48517431322",
	priceRange: "70–100 zł / 60 min",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Radzionków",
		addressRegion: "śląskie",
		addressCountry: "PL",
	},
	areaServed: [
		...["Radzionków", "Bytom", "Piekary Śląskie", "Tarnowskie Góry"].map((name) => ({ "@type": "City", name })),
		{ "@type": "Country", name: "Polska" },
	],
	founder: {
		"@type": "Person",
		name: "Dawid Chrząszcz",
		jobTitle: "Korepetytor matematyki",
		image: `${SITE}/profile.webp`,
	},
	makesOffer: [
		"Korepetycje z matematyki: matura podstawowa",
		"Korepetycje z matematyki: matura rozszerzona",
		"Korepetycje z matematyki: wsparcie bieżące w liceum i technikum",
	].map((name) => ({
		"@type": "Offer",
		itemOffered: { "@type": "Service", name, serviceType: "Korepetycje z matematyki" },
	})),
};

const witryna = {
	"@type": "WebSite",
	"@id": `${SITE}/#witryna`,
	name: "DC Math",
	url: `${SITE}/`,
	inLanguage: "pl",
	publisher: { "@id": firma["@id"] },
};

// sciezka: [[nazwa, adres], ...] od strony głównej do bieżącej
export const okruszki = (sciezka) => ({
	"@type": "BreadcrumbList",
	itemListElement: [["Strona główna", "/"], ...sciezka].map(([name, url], i) => ({
		"@type": "ListItem",
		position: i + 1,
		name,
		item: SITE + url,
	})),
});

export const graf = (...elementy) => ({ "@context": "https://schema.org", "@graph": elementy });

export const daneStrukturalne = (route) => {
	if (route === "/") return graf(firma, witryna);
	const p = PAGES[route];
	return graf(
		{
			"@type": "WebPage",
			name: p.title,
			description: p.description,
			url: SITE + route,
			inLanguage: "pl",
			isPartOf: { "@id": witryna["@id"], "@type": "WebSite", name: "DC Math", url: `${SITE}/` },
		},
		okruszki([[p.nazwa, route]]),
	);
};
