// Prosty routing bez dodatkowych bibliotek.
// Na produkcji (Firebase przepisuje każdą ścieżkę na index.html) używamy ładnych adresów /arkusze i /wzory.
// Gdy strona jest zbudowana z base "./" (np. podgląd z pliku), przechodzimy na adresy #/arkusze.
export const HASH_MODE = import.meta.env.BASE_URL === "./";

export const ROUTES = ["/", "/arkusze", "/wzory"];

export const routeHref = (route) => (HASH_MODE ? `#${route}` : route);

export const sectionHref = (id) => (HASH_MODE ? `#${id}` : `/#${id}`);

export const readRoute = () => {
	const { hash, pathname } = window.location;
	if (hash.startsWith("#/")) {
		const r = hash.slice(1).replace(/\/+$/, "") || "/";
		return ROUTES.includes(r) ? r : "/";
	}
	if (HASH_MODE) return "/";
	const p = pathname.replace(/\/+$/, "") || "/";
	return ROUTES.includes(p) ? p : "/";
};
