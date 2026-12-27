import { HASH_MODE } from "../utils/routes";

// Omówienia arkuszy to osobne, gotowe strony HTML w public/omowienie/.
// Na produkcji Firebase podaje je przed przekierowaniem na index.html, więc działają pod własnym adresem.
const href = (slug) => `${import.meta.env.BASE_URL}omowienie/${slug}/${HASH_MODE ? "index.html" : ""}`;

export const NAJNOWSZE_OMOWIENIE = {
	href: href("grudzien-2026"),
	data: "18 grudnia 2026",
	tytul: "Próbna matura z 18 grudnia",
	poziom: "poziom podstawowy",
	zadan: 34,
	punktow: 50,
};
